import { NextResponse } from "next/server";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { supabaseAdmin } from "@/lib/supabase/server";
import { replySchema } from "@/lib/validation";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!rateLimit(`replies:${clientKey(request)}`, 30)) {
    return NextResponse.json(
      { error: { code: "RATE_LIMITED", message: "Terlalu banyak permintaan. Coba lagi nanti." } },
      { status: 429 },
    );
  }

  const { id } = await params;
  const parsed = replySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } },
      { status: 400 },
    );
  }

  const db = supabaseAdmin();
  const { data: gift } = await db
    .from("gifts")
    .select("id")
    .eq("id", id)
    .eq("visibility", "visible")
    .maybeSingle();

  if (!gift) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Hadiah tidak ditemukan." } },
      { status: 404 },
    );
  }

  const { data: reply, error } = await db
    .from("gift_replies")
    .insert({ gift_id: id, content: parsed.data.content })
    .select("id, content, created_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Gagal menyimpan balasan." } },
      { status: 500 },
    );
  }

  await db.from("gift_events").insert({ gift_id: id, event_type: "replied" });
  return NextResponse.json({ reply }, { status: 201 });
}
