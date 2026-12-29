import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";
import { hashToken } from "@/lib/tokens";
import { statusSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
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

  const parsed = statusSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } },
      { status: 400 },
    );
  }

  const { data: page } = await db
    .from("birthday_pages")
    .update({ status: parsed.data.status })
    .eq("id", access.page_id)
    .select("id, status")
    .single();

  return NextResponse.json({ page });
}
