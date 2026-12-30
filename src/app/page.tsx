import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const steps = [
  { title: "Buat", desc: "Buat halaman ulang tahun untuk orang terdekat." },
  { title: "Bagikan", desc: "Kirim link kontribusi ke teman dan keluarga." },
  { title: "Kumpulkan", desc: "Semua hadiah terkumpul di satu halaman." },
];

const features = [
  { icon: "✉️", title: "Surat", desc: "Pesan personal yang ditulis dari hati." },
  { icon: "🎵", title: "Lagu", desc: "Link Spotify atau YouTube yang bermakna." },
  { icon: "📷", title: "Foto", desc: "Kenangan dalam gambar beserta ceritanya." },
  { icon: "💬", title: "Balasan", desc: "Penerima dapat membalas setiap hadiah." },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-5">
        <span className="font-display text-xl font-semibold italic text-deep">Little Memories</span>
        <Link href="/create">
          <Button>Buat Halaman</Button>
        </Link>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden px-4 py-24 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-deep/80">sebuah film kecil untukmu</p>
          <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold italic text-deep sm:text-6xl">
            Kumpulkan kenangan untuk orang terdekat dalam satu halaman.
          </h1>
          <p className="mx-auto mt-5 max-w-xl font-display text-lg italic text-deep/85 sm:text-xl">
            Hadiah ulang tahun digital kolaboratif — surat, lagu, dan foto dari semua orang yang peduli.
          </p>
          <Link href="/create" className="mt-9 inline-block">
            <Button className="px-8 py-3 text-base">Buat Halaman Ulang Tahun</Button>
          </Link>
        </section>

        <section className="mx-auto w-full max-w-5xl px-4 py-12">
          <h2 className="text-center text-3xl font-semibold italic text-deep">Cara kerja</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {steps.map((s, i) => (
              <Card key={s.title} className="text-center">
                <span className="text-sm font-semibold text-primary">0{i + 1}</span>
                <h3 className="mt-1 text-xl font-semibold text-deep">{s.title}</h3>
                <p className="mt-1 text-sm text-navy/70">{s.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-4 py-12">
          <h2 className="text-center text-3xl font-semibold italic text-deep">Semua yang bisa dikirim</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card key={f.title}>
                <span aria-hidden className="text-2xl">{f.icon}</span>
                <h3 className="mt-2 text-xl font-semibold text-deep">{f.title}</h3>
                <p className="mt-1 text-sm text-navy/70">{f.desc}</p>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-sky/30 px-4 py-6 text-center text-xs text-navy/60">
        Little Memories — hadiah ulang tahun digital kolaboratif.
      </footer>
    </div>
  );
}
