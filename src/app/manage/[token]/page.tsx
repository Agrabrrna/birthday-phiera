"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Modal } from "@/components/ui/modal";
import { Skeleton } from "@/components/ui/skeleton";
import type { Gift, Page } from "@/lib/types";

export default function ManagePage() {
  const { token } = useParams<{ token: string }>();
  const [page, setPage] = useState<Page | null>(null);
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "notfound">("loading");
  const [deleting, setDeleting] = useState<Gift | null>(null);

  const load = useCallback(() => {
    fetch(`/api/manage/${token}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        setPage(d.page);
        setGifts(d.gifts);
        setState("ready");
      })
      .catch(() => setState("notfound"));
  }, [token]);

  useEffect(load, [load]);

  async function toggleStatus() {
    if (!page) return;
    const status = page.status === "open" ? "closed" : "open";
    const res = await fetch(`/api/manage/${token}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) setPage({ ...page, status });
  }

  async function toggleVisibility(gift: Gift) {
    const visibility = gift.visibility === "visible" ? "hidden" : "visible";
    const res = await fetch(`/api/manage/${token}/gifts/${gift.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visibility }),
    });
    if (res.ok) setGifts((gs) => gs.map((g) => (g.id === gift.id ? { ...g, visibility } : g)));
  }

  async function confirmDelete() {
    if (!deleting) return;
    const res = await fetch(`/api/manage/${token}/gifts/${deleting.id}`, { method: "DELETE" });
    if (res.ok) setGifts((gs) => gs.filter((g) => g.id !== deleting.id));
    setDeleting(null);
  }

  if (state === "loading") {
    return (
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="mt-6 h-24" />
      </main>
    );
  }

  if (state === "notfound" || !page) {
    return (
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-deep">Link management tidak valid</h1>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
      <p className="text-sm text-navy/60">Dashboard Host</p>
      <div className="mt-1 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold text-deep">{page.recipient_name}</h1>
        <Badge tone={page.status}>{page.status === "open" ? "Kontribusi dibuka" : "Kontribusi ditutup"}</Badge>
      </div>

      <Card className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-deep">Status kontribusi</p>
          <p className="text-xs text-navy/60">
            {page.status === "open" ? "Teman & keluarga dapat mengirim hadiah." : "Hadiah baru tidak dapat dikirim."}
          </p>
        </div>
        <Button variant="secondary" onClick={toggleStatus}>
          {page.status === "open" ? "Tutup kontribusi" : "Buka kontribusi"}
        </Button>
      </Card>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-deep">Hadiah ({gifts.length})</h2>
        {gifts.length === 0 ? (
          <div className="mt-4">
            <EmptyState title="Belum ada hadiah" description="Bagikan link kontribusi untuk mulai mengumpulkan kenangan." />
          </div>
        ) : (
          <ul className="mt-4 flex flex-col gap-3">
            {gifts.map((gift) => (
              <li key={gift.id}>
                <Card className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-deep">{gift.sender_name}</p>
                      <Badge tone={gift.visibility}>{gift.visibility === "visible" ? "Tampil" : "Disembunyikan"}</Badge>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-navy/70">
                      {gift.type === "letter" ? gift.content : gift.type === "music" ? gift.music_url : gift.gift_photos?.[0]?.caption ?? "Foto"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => toggleVisibility(gift)}>
                      {gift.visibility === "visible" ? "Sembunyikan" : "Tampilkan"}
                    </Button>
                    <Button variant="danger" onClick={() => setDeleting(gift)}>Hapus</Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Modal
        open={!!deleting}
        title="Hapus hadiah?"
        danger
        confirmLabel="Hapus"
        onClose={() => setDeleting(null)}
        onConfirm={confirmDelete}
      >
        Hadiah dari {deleting?.sender_name} beserta foto dan balasannya akan dihapus permanen.
      </Modal>
    </main>
  );
}
