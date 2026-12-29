import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";
import { hashToken } from "@/lib/tokens";
import { visibilitySchema } from "@/lib/validation";

async function authorize(token: string) {
  const db = supabaseAdmin();
  const { data: access } = await db
    .from("page_access")
    .select("page_id")
    .eq("token_hash", hashToken(token))
    .eq("type", "management")
    .maybeSingle();
  return access?.page_id as string | undefined;
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ token: string; id: string }> },
) {
  const { token, id } = await params;
  const pageId = await authorize(token);
  if (!pageId) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Link management tidak valid." } },
      { status: 404 },
    );
  }

  const parsed = visibilitySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } },
      { status: 400 },
    );
  }

  const db = supabaseAdmin();
  const { data: gift } = await db
    .from("gifts")
    .update({ visibility: parsed.data.visibility })
    .eq("id", id)
    .eq("page_id", pageId)
    .select("id, visibility")
    .maybeSingle();

  if (!gift) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Hadiah tidak ditemukan." } },
      { status: 404 },
    );
  }

  await db.from("gift_events").insert({
    gift_id: id,
    event_type: parsed.data.visibility === "hidden" ? "hidden" : "shown",
  });
  return NextResponse.json({ gift });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ token: string; id: string }> },
) {
  const { token, id } = await params;
  const pageId = await authorize(token);
  if (!pageId) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Link management tidak valid." } },
      { status: 404 },
    );
  }

  const db = supabaseAdmin();
  const { data: gift } = await db
    .from("gifts")
    .delete()
    .eq("id", id)
    .eq("page_id", pageId)
    .select("id")
    .maybeSingle();

  if (!gift) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Hadiah tidak ditemukan." } },
      { status: 404 },
    );
  }

  return NextResponse.json({ ok: true });
}
