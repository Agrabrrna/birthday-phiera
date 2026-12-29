import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const db = supabaseAdmin();

  const { data: page } = await db
    .from("birthday_pages")
    .select("id, recipient_name, birthday_date, opening_message, public_slug, status, created_at")
    .eq("public_slug", slug)
    .maybeSingle();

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
    .eq("visibility", "visible")
    .order("created_at", { ascending: false });

  return NextResponse.json({ page, gifts: gifts ?? [] });
}
