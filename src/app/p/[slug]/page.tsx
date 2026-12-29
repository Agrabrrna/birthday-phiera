"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import type { Gift, Page } from "@/lib/types";

const icons = { letter: "✉️", music: "🎵", photo: "📷" } as const;

const photoUrl = (path?: string) =>
  path
    ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/gift-photos/${path}`
    : null;

export default function RecipientPage() {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<Page | null>(null);
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "notfound">("loading");

  useEffect(() => {
    fetch(`/api/pages/${slug}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        setPage(d.page);
        setGifts(d.gifts);
        setState("ready");
      })
      .catch(() => setState("notfound"));
  }, [slug]);

  if (state === "loading") {
    return (
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <Skeleton className="h-8 w-48" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => <Skeleton key={i} className="h-36" />)}
        </div>
      </main>
    );
  }

  if (state === "notfound" || !page) {
    return (
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-deep">Halaman tidak ditemukan</h1>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <header className="text-center">
        <p className="text-sm text-navy/60">Selamat ulang tahun,</p>
        <h1 className="mt-1 text-3xl font-bold text-deep sm:text-4xl">{page.recipient_name}</h1>
        {page.opening_message && (
          <p className="mx-auto mt-3 max-w-xl text-sm text-navy/70">{page.opening_message}</p>
        )}
      </header>

      <section className="mt-10">
        {gifts.length === 0 ? (
          <EmptyState
            title="Belum ada hadiah"
            description="Bagikan link kontribusi untuk mulai mengumpulkan kenangan."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gifts.map((gift) => (
              <Link key={gift.id} href={`/p/${slug}/gift/${gift.id}`} className="group">
                <Card className="h-full transition-shadow group-hover:shadow-md">
                  {gift.type === "photo" && photoUrl(gift.gift_photos?.[0]?.storage_path) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photoUrl(gift.gift_photos?.[0]?.storage_path)!}
                      alt={gift.gift_photos?.[0]?.caption ?? `Foto dari ${gift.sender_name}`}
                      className="mb-3 h-40 w-full rounded-xl object-cover"
                    />
                  ) : (
                    <span aria-hidden className="text-2xl">{icons[gift.type]}</span>
                  )}
                  <p className="mt-2 font-semibold text-deep">Dari {gift.sender_name}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-navy/70">
                    {gift.type === "letter" ? gift.content : gift.type === "music" ? gift.music_url : gift.gift_photos?.[0]?.caption ?? "Foto kenangan"}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
