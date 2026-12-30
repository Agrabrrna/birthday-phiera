"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import type { Gift } from "@/lib/types";

const photoUrl = (path?: string) =>
  path
    ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/gift-photos/${path}`
    : null;

function embedUrl(url: string) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com") && u.searchParams.get("v")) {
      return `https://www.youtube.com/embed/${u.searchParams.get("v")}`;
    }
    if (u.hostname === "youtu.be") return `https://www.youtube.com/embed${u.pathname}`;
    if (u.hostname.includes("spotify.com")) {
      return `https://open.spotify.com/embed${u.pathname}`;
    }
  } catch {}
  return null;
}

export default function GiftDetailPage() {
  const { slug, giftId } = useParams<{ slug: string; giftId: string }>();
  const reduceMotion = useReducedMotion();
  const [gift, setGift] = useState<Gift | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "notfound">("loading");
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/pages/${slug}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        const found = (d.gifts as Gift[]).find((g) => g.id === giftId);
        if (!found) return setState("notfound");
        setGift(found);
        setState("ready");
      })
      .catch(() => setState("notfound"));
  }, [slug, giftId]);

  async function onReply(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSending(true);
    const res = await fetch(`/api/gifts/${giftId}/replies`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: reply }),
    });
    const data = await res.json();
    setSending(false);
    if (!res.ok) return setError(data.error?.message ?? "Terjadi kesalahan.");
    setGift((g) => (g ? { ...g, gift_replies: [...(g.gift_replies ?? []), data.reply] } : g));
    setReply("");
  }

  if (state === "loading") {
    return (
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-10">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="mt-4 h-48" />
      </main>
    );
  }

  if (state === "notfound" || !gift) {
    return (
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-deep">Hadiah tidak ditemukan</h1>
        <Link href={`/p/${slug}`} className="mt-4 inline-block text-sm text-primary underline">Kembali ke daftar hadiah</Link>
      </main>
    );
  }

  const embed = gift.type === "music" && gift.music_url ? embedUrl(gift.music_url) : null;

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-10">
      <Link href={`/p/${slug}`} className="text-sm text-primary underline">← Kembali</Link>
      <p className="mt-4 text-sm text-navy/60">Hadiah dari</p>
      <h1 className="text-2xl font-bold text-deep">{gift.sender_name}</h1>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <Card className="mt-4">
        {gift.type === "letter" && (
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-navy">{gift.content}</p>
        )}
        {gift.type === "music" && gift.music_url && (
          <div>
            {embed ? (
              <iframe
                src={embed}
                title="Lagu dari hadiah"
                className="h-40 w-full rounded-xl"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                loading="lazy"
              />
            ) : null}
            <a href={gift.music_url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-primary underline">
              Buka lagu di tab baru
            </a>
          </div>
        )}
        {gift.type === "photo" && (
          <div>
            {photoUrl(gift.gift_photos?.[0]?.storage_path) && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photoUrl(gift.gift_photos?.[0]?.storage_path)!}
                alt={gift.gift_photos?.[0]?.caption ?? `Foto dari ${gift.sender_name}`}
                className="w-full rounded-xl object-cover"
              />
            )}
            {gift.gift_photos?.[0]?.caption && (
              <p className="mt-3 text-sm text-navy/70">{gift.gift_photos[0].caption}</p>
            )}
          </div>
        )}
        </Card>
      </motion.div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-deep">Balasan</h2>
        {(gift.gift_replies ?? []).length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {gift.gift_replies!.map((r) => (
              <li key={r.id} className="rounded-lg border border-[#7dd3fc]/15 bg-ice px-4 py-2.5 text-sm text-navy">{r.content}</li>
            ))}
          </ul>
        )}
        <form onSubmit={onReply} className="mt-4 flex flex-col gap-3">
          <Textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            required
            maxLength={2000}
            placeholder="Tulis balasan untuk pengirim..."
            aria-label="Balasan"
          />
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <Button type="submit" disabled={sending}>{sending ? "Mengirim..." : "Kirim Balasan"}</Button>
        </form>
      </section>
    </main>
  );
}
