import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";
import { hashToken } from "@/lib/tokens";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params;
  const db = supabaseAdmin();

  const { data: access } = await db
    .from("page_access")
    .select("page_id")
    .eq("token_hash", hashToken(token))
    .eq("type", "management")
    .maybeSingle();

  if (!access) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Link management tidak valid." } },
      { status: 404 },
    );
  }

  const { data: page } = await db
    .from("birthday_pages")
    .select("id, recipient_name, birthday_date, opening_message, public_slug, status, created_at")
    .eq("id", access.page_id)
    .single();

  if (!page) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Halaman tidak ditemukan." } },
      { status: 404 },
    );
  }

  const { data: gifts } = await db
    .from("gifts")
    .select("id, type, sender_name, content, music_url, visibility, created_at, gift_photos(storage_path, caption), gift_replies(id, content, created_at)")
    .eq("page_id", page.id)
    .order("created_at", { ascending: false });

  return NextResponse.json({ page, gifts: gifts ?? [] });
}
