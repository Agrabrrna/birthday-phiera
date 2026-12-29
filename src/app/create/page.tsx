"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";

type Links = { public: string; contribution: string; management: string };

export default function CreatePage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [links, setLinks] = useState<Links | null>(null);
  const [copied, setCopied] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        recipientName: form.get("recipientName"),
        birthdayDate: form.get("birthdayDate"),
        openingMessage: form.get("openingMessage") || undefined,
      }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error?.message ?? "Terjadi kesalahan.");
    setLinks(data.links);
  }

  async function copy(label: string, value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(""), 2000);
  }

  if (links) {
    const items = [
      { label: "Link publik (untuk penerima)", value: links.public },
      { label: "Link kontribusi (untuk teman & keluarga)", value: links.contribution },
      { label: "Link management (RAHASIA — simpan baik-baik)", value: links.management },
    ];
    return (
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-10">
        <h1 className="text-2xl font-bold text-deep">Halaman berhasil dibuat!</h1>
        <p className="mt-2 text-sm text-navy/70">
          Bagikan link kontribusi ke teman dan keluarga. Link management hanya ditampilkan sekali — simpan sekarang.
        </p>
        <div className="mt-6 flex flex-col gap-4">
          {items.map((item) => (
            <Card key={item.label}>
              <p className="text-sm font-semibold text-deep">{item.label}</p>
              <p className="mt-1 break-all text-xs text-navy/70">{item.value}</p>
              <Button variant="secondary" className="mt-3" onClick={() => copy(item.label, item.value)}>
                {copied === item.label ? "Tersalin!" : "Salin link"}
              </Button>
            </Card>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-10">
      <h1 className="text-2xl font-bold text-deep">Buat Halaman Ulang Tahun</h1>
      <p className="mt-2 text-sm text-navy/70">Isi data penerima, lalu bagikan link ke orang-orang terdekat.</p>
      <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-deep">
          Nama penerima
          <Input name="recipientName" required maxLength={80} placeholder="Contoh: Phiera" />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-deep">
          Tanggal ulang tahun
          <Input name="birthdayDate" type="date" required />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-deep">
          Pesan pembuka (opsional)
          <Textarea name="openingMessage" maxLength={1000} placeholder="Tulis pesan hangat untuk penerima..." />
        </label>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={loading}>{loading ? "Membuat..." : "Buat Halaman"}</Button>
      </form>
    </main>
  );
}
