import { NextResponse } from "next/server";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { supabaseAdmin } from "@/lib/supabase/server";
import { generateSlug, generateToken, hashToken } from "@/lib/tokens";
import { createPageSchema } from "@/lib/validation";

export async function POST(request: Request) {
  if (!rateLimit(`pages:${clientKey(request)}`, 10)) {
    return NextResponse.json(
      { error: { code: "RATE_LIMITED", message: "Terlalu banyak permintaan. Coba lagi nanti." } },
      { status: 429 },
    );
  }

  const parsed = createPageSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } },
      { status: 400 },
    );
  }

  const { recipientName, birthdayDate, openingMessage } = parsed.data;
  const db = supabaseAdmin();
  const publicSlug = generateSlug();
  const contributionToken = generateToken();
  const managementToken = generateToken();

  const { data: page, error } = await db
    .from("birthday_pages")
    .insert({
      recipient_name: recipientName,
      birthday_date: birthdayDate,
      opening_message: openingMessage || null,
      public_slug: publicSlug,
      host_token_hash: hashToken(managementToken),
    })
    .select("id, recipient_name, birthday_date, opening_message, public_slug, status, created_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Gagal membuat halaman." } },
      { status: 500 },
    );
  }

  const { error: accessError } = await db.from("page_access").insert([
    { page_id: page.id, token_hash: hashToken(contributionToken), type: "contribution" },
    { page_id: page.id, token_hash: hashToken(managementToken), type: "management" },
  ]);

  if (accessError) {
    await db.from("birthday_pages").delete().eq("id", page.id);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Gagal membuat halaman." } },
      { status: 500 },
    );
  }

  const origin = new URL(request.url).origin;
  return NextResponse.json(
    {
      page,
      links: {
        public: `${origin}/p/${publicSlug}`,
        contribution: `${origin}/c/${contributionToken}`,
        management: `${origin}/manage/${managementToken}`,
      },
    },
    { status: 201 },
  );
}
