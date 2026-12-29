# Little Memories

Platform web untuk membuat hadiah ulang tahun digital secara kolaboratif. Host membuat satu halaman ulang tahun, membagikan link kontribusi, lalu teman/keluarga mengirim surat, lagu, dan foto kenangan tanpa perlu akun. Penerima membuka hadiah satu per satu dan dapat membalas tiap hadiah.

## Teknologi

- Next.js (App Router) + TypeScript + Tailwind CSS
- Supabase (PostgreSQL + Storage + RLS)
- Motion, Lucide React
- Vercel (deployment)

## Struktur

- `docs/` — dokumen perencanaan (PRD, SRS, TDD, UIUX-Spec, TEST-PLAN, DEVELOPMENT-TASKS)
- `src/` — source code aplikasi Next.js
- `supabase/migrations/` — SQL migration

## Instalasi

```bash
cd src
npm install
```

## Konfigurasi

Salin `.env.example` ke `.env.local` di `src/` lalu isi credential Supabase:

```bash
cp ../.env.example .env.local
```

Jangan pernah commit `.env.local` atau service role key.

## Menjalankan

```bash
cd src
npm run dev
```

Buka http://localhost:3000.

## Build & Lint

```bash
cd src
npm run lint
npm run build
```
