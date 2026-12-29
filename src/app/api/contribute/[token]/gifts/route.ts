import { NextResponse } from "next/server";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { supabaseAdmin } from "@/lib/supabase/server";
import { hashToken } from "@/lib/tokens";
import { giftSchema, MAX_PHOTO_BYTES } from "@/lib/validation";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  if (!rateLimit(`gifts:${clientKey(request)}`, 20)) {
    return NextResponse.json(
      { error: { code: "RATE_LIMITED", message: "Terlalu banyak permintaan. Coba lagi nanti." } },
      { status: 429 },
    );
  }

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

  const isPhoto = request.headers.get("content-type")?.includes("multipart/form-data");
  let gift: { type: "letter" | "music" | "photo"; senderName: string; content?: string; musicUrl?: string; caption?: string };
  let photo: File | null = null;

  if (isPhoto) {
    const form = await request.formData();
    const parsed = giftSchema.safeParse({
      type: form.get("type"),
      senderName: form.get("senderName"),
      caption: form.get("caption") || undefined,
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } },
        { status: 400 },
      );
    }
    gift = parsed.data;
    const file = form.get("photo");
    if (!(file instanceof File) || !file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Foto wajib berupa gambar." } },
        { status: 400 },
      );
    }
    if (file.size > MAX_PHOTO_BYTES) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Ukuran foto maksimal 5 MB." } },
        { status: 400 },
      );
    }
    photo = file;
  } else {
    const parsed = giftSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } },
        { status: 400 },
      );
    }
    gift = parsed.data;
  }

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

  if (photo) {
    const ext = photo.name.split(".").pop()?.replace(/[^a-z0-9]/gi, "").toLowerCase() || "jpg";
    const path = `gifts/${created.id}/${crypto.randomUUID()}.${ext}`;
    const { error: uploadError } = await db.storage
      .from("gift-photos")
      .upload(path, photo, { contentType: photo.type });
    if (uploadError) {
      await db.from("gifts").delete().eq("id", created.id);
      return NextResponse.json(
        { error: { code: "INTERNAL_ERROR", message: "Gagal mengunggah foto." } },
        { status: 500 },
      );
    }
    await db.from("gift_photos").insert({
      gift_id: created.id,
      storage_path: path,
      caption: gift.type === "photo" ? gift.caption ?? null : null,
    });
  }

  await db.from("gift_events").insert({ gift_id: created.id, event_type: "created" });
  return NextResponse.json({ gift: created }, { status: 201 });
}
