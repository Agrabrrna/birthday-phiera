import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";
import { hashToken } from "@/lib/tokens";
import { giftSchema } from "@/lib/validation";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params;
  const db = supabaseAdmin();

  const { data: access } = await db
    .from("page_access")
    .select("page_id")
    .eq("token_hash", hashToken(token))
    .eq("type", "contribution")
    .maybeSingle();

  if (!access) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Link kontribusi tidak valid." } },
      { status: 404 },
    );
  }

  const { data: page } = await db
    .from("birthday_pages")
    .select("status")
    .eq("id", access.page_id)
    .single();

  if (page?.status !== "open") {
    return NextResponse.json(
      { error: { code: "CLOSED", message: "Kontribusi sudah ditutup." } },
      { status: 403 },
    );
  }

  const parsed = giftSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } },
      { status: 400 },
    );
  }

  const gift = parsed.data;
  const { data: created, error } = await db
    .from("gifts")
    .insert({
      page_id: access.page_id,
      type: gift.type,
      sender_name: gift.senderName,
      content: gift.type === "letter" ? gift.content : null,
      music_url: gift.type === "music" ? gift.musicUrl : null,
    })
    .select("id, type, sender_name, content, music_url, visibility, created_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Gagal menyimpan hadiah." } },
      { status: 500 },
    );
  }

  await db.from("gift_events").insert({ gift_id: created.id, event_type: "created" });
  return NextResponse.json({ gift: created }, { status: 201 });
}
