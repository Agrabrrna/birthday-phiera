"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";

type PageInfo = { recipient_name: string; birthday_date: string; opening_message: string | null; status: "open" | "closed" };
type GiftType = "letter" | "music" | "photo";

const types: { value: GiftType; label: string; hint: string }[] = [
  { value: "letter", label: "Surat", hint: "Pesan personal untuk penerima" },
  { value: "music", label: "Lagu", hint: "Link Spotify atau YouTube" },
  { value: "photo", label: "Foto", hint: "Kenangan dalam gambar" },
];

export default function ContributePage() {
  const { token } = useParams<{ token: string }>();
  const [page, setPage] = useState<PageInfo | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [type, setType] = useState<GiftType>("letter");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    fetch(`/api/contribute/${token}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setPage(d.page))
      .catch(() => setNotFound(true));
  }, [token]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const senderName = String(form.get("senderName") ?? "");
    let res: Response;

    if (type === "photo") {
      const body = new FormData();
      body.set("type", "photo");
      body.set("senderName", senderName);
      body.set("caption", String(form.get("caption") ?? ""));
      const file = form.get("photo");
      if (file instanceof File) body.set("photo", file);
      res = await fetch(`/api/contribute/${token}/gifts`, { method: "POST", body });
    } else {
      const payload: Record<string, string> = { type, senderName };
      if (type === "letter") payload.content = String(form.get("content") ?? "");
      if (type === "music") payload.musicUrl = String(form.get("musicUrl") ?? "");
      res = await fetch(`/api/contribute/${token}/gifts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error?.message ?? "Terjadi kesalahan.");
    setSent(true);
  }

  if (notFound) {
    return (
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-deep">Link tidak valid</h1>
        <p className="mt-2 text-sm text-navy/70">Periksa kembali link kontribusi yang kamu terima.</p>
      </main>
    );
  }

  if (!page) {
    return <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 text-center text-sm text-navy/60">Memuat...</main>;
  }

  if (page.status === "closed") {
    return (
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-deep">Kontribusi sudah ditutup</h1>
        <p className="mt-2 text-sm text-navy/70">Halaman untuk {page.recipient_name} tidak lagi menerima hadiah baru.</p>
      </main>
    );
  }

  if (sent) {
    return (
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-deep">Hadiah terkirim! 🎉</h1>
        <p className="mt-2 text-sm text-navy/70">Terima kasih sudah ikut merayakan ulang tahun {page.recipient_name}.</p>
        <Button className="mt-6" onClick={() => setSent(false)}>Kirim hadiah lain</Button>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-10">
      <p className="text-sm text-navy/60">Ulang tahun</p>
      <h1 className="text-2xl font-bold text-deep">{page.recipient_name}</h1>
      {page.opening_message && <p className="mt-2 text-sm text-navy/70">{page.opening_message}</p>}

      <div className="mt-6 grid grid-cols-3 gap-2" role="tablist" aria-label="Jenis hadiah">
        {types.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={type === t.value}
            onClick={() => setType(t.value)}
            className={`rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
              type === t.value ? "border-primary bg-ice text-deep" : "border-sky/40 bg-transparent text-navy/70 hover:bg-ice/50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-navy/60">{types.find((t) => t.value === type)?.hint}</p>

      <Card className="mt-4">
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-deep">
            Nama kamu
            <Input name="senderName" required maxLength={80} placeholder="Nama pengirim" />
          </label>
          {type === "letter" && (
            <label className="flex flex-col gap-1.5 text-sm font-medium text-deep">
              Isi surat
              <Textarea name="content" required maxLength={5000} placeholder="Tulis pesanmu..." />
            </label>
          )}
          {type === "music" && (
            <label className="flex flex-col gap-1.5 text-sm font-medium text-deep">
              Link lagu (Spotify / YouTube)
              <Input name="musicUrl" type="url" required placeholder="https://open.spotify.com/..." />
            </label>
          )}
          {type === "photo" && (
            <>
              <label className="flex flex-col gap-1.5 text-sm font-medium text-deep">
                Foto
                <Input name="photo" type="file" accept="image/*" required />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-medium text-deep">
                Caption (opsional)
                <Input name="caption" maxLength={500} placeholder="Cerita di balik foto ini..." />
              </label>
            </>
          )}
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <Button type="submit" disabled={loading}>{loading ? "Mengirim..." : "Kirim Hadiah"}</Button>
        </form>
      </Card>
    </main>
  );
}
