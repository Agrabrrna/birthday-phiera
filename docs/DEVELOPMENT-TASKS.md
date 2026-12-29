# Development Task Breakdown — Little Memories

| Field | Value |
|---|---|
| Document Version | 1.0 |
| Referensi | [PRD.md](./PRD.md), [SRS.md](./SRS.md), [TDD.md](./TDD.md), [UIUX-Spec.md](./UIUX-Spec.md) |
| Bahasa | Indonesia |

> Urutan berdasarkan dependensi & prioritas. Setiap task punya ID, dependensi, dan Definition of Done (DoD). Estimasi waktu tidak dicantumkan tanpa asumsi kapasitas tim.

## 1. Phase 1 — Foundation

| ID | Task | Dependensi | DoD |
|---|---|---|---|
| T-01 | Setup proyek Next.js App Router + TypeScript + Tailwind | — | `npm run dev` jalan; lint & type check bersih |
| T-02 | Setup Supabase project (free tier) + env vars | T-01 | Koneksi DB & Storage terverifikasi |
| T-03 | Implementasi design tokens & komponen UI dasar (Button, Card, Input, Badge, Skeleton, EmptyState, Modal, Toast) | T-01 | Komponen sesuai UIUX-Spec; responsif |
| T-04 | Setup layout global, font, metadata | T-01, T-03 | Layout konsisten di semua route |
| T-05 | Migrasi DDL + RLS (bagian 3 TDD) | T-02 | Tabel, constraint, index, policy aktif |
| T-06 | Utility token: generate & hash (SHA-256) | T-01 | Unit test generate/hash lulus |
| T-07 | Utility validasi (Zod) untuk semua payload | T-01 | Skema validasi teruji |

## 2. Phase 2 — Core Features

| ID | Task | Dependensi | DoD |
|---|---|---|---|
| T-08 | API `POST /api/pages` + generate 3 link | T-05, T-06, T-07 | Halaman tersimpan; 3 link unik; management token sekali tampil |
| T-09 | Halaman `/create` (form + tampilan link + salin) | T-03, T-08 | Alur buat halaman end-to-end |
| T-10 | API `GET /api/contribute/[token]` | T-05, T-06 | Token valid → info; invalid → 404 |
| T-11 | Halaman `/c/[token]` (pemilih jenis + form dinamis) | T-03, T-10 | 3 jenis hadiah dapat diisi |
| T-12 | API `POST /api/contribute/[token]/gifts` (letter/music/photo) | T-05, T-07, T-10 | Validasi per jenis; tolak saat closed |
| T-13 | Integrasi Supabase Storage upload foto + validasi MIME/ukuran | T-02, T-12 | Foto tersimpan; file invalid ditolak |
| T-14 | API `GET /api/pages/[slug]` (hanya hadiah visible) | T-05 | Hidden tidak tampil |
| T-15 | Halaman `/p/[slug]` (hero + grid hadiah + empty state) | T-03, T-14 | Halaman recipient tampil responsif |

## 3. Phase 3 — Recipient Experience

| ID | Task | Dependensi | DoD |
|---|---|---|---|
| T-16 | Halaman `/p/[slug]/gift/[giftId]` (render per jenis) | T-15 | Surat/foto/lagu tampil |
| T-17 | Embed Spotify/YouTube + fallback link | T-16 | Embed atau fallback tampil |
| T-18 | API `POST /api/gifts/[id]/replies` | T-05, T-07 | Balasan tersimpan; validasi konten |
| T-19 | Form balasan di gift detail | T-16, T-18 | Recipient dapat membalas |
| T-20 | Animasi reveal hadiah (Motion) + `prefers-reduced-motion` | T-16 | Animasi halus; hormati preferensi |

## 4. Phase 4 — Management & Security

| ID | Task | Dependensi | DoD |
|---|---|---|---|
| T-21 | API `GET /api/manage/[token]` | T-05, T-06 | Dashboard data hanya via token valid |
| T-22 | Halaman `/manage/[token]` (ringkasan + daftar hadiah) | T-03, T-21 | Dashboard tampil |
| T-23 | API `PATCH /api/manage/[token]/gifts/[id]` (visibility) | T-21 | Hidden tidak tampil di publik |
| T-24 | API `DELETE /api/manage/[token]/gifts/[id]` | T-21 | Hapus hadiah + foto/balasan/event |
| T-25 | API `PATCH /api/manage/[token]/status` | T-21 | Buka/tutup kontribusi; contributor ditolak saat closed |
| T-26 | Aksi dashboard: toggle kontribusi, sembunyikan, hapus (konfirmasi) | T-22, T-23, T-24, T-25 | Semua aksi berfungsi |
| T-27 | Hardening: rate limiting, CSP, sanitasi output, audit `gift_events` | T-12, T-18, T-23 | Tidak ada celah kritis |
| T-28 | Landing page `/` | T-03, T-04 | Hero, CTA, cara kerja tampil |

## 5. Phase 5 — Testing & Deployment

| ID | Task | Dependensi | DoD |
|---|---|---|---|
| T-29 | Unit test utility (token, validasi) | T-06, T-07 | Lulus |
| T-30 | Integration test API (semua endpoint) | T-08..T-25 | Lulus sesuai Test Plan |
| T-31 | E2E test alur host → contributor → recipient → manage | T-09, T-11, T-15, T-19, T-26 | Lulus |
| T-32 | Audit aksesibilitas & responsif | T-28, T-15, T-16, T-22 | WCAG AA target; mobile OK |
| T-33 | Deploy Vercel + env production | T-30, T-31 | Produk live; smoke test lulus |

## 6. Matriks Dependensi Ringkas

```mermaid
flowchart TD
    T01 --> T02 --> T05
    T01 --> T03
    T01 --> T06
    T01 --> T07
    T05 --> T08 --> T09
    T05 --> T10 --> T11
    T10 --> T12 --> T13
    T05 --> T14 --> T15
    T15 --> T16 --> T17
    T16 --> T19
    T05 --> T18 --> T19
    T05 --> T21 --> T22
    T21 --> T23
    T21 --> T24
    T21 --> T25
    T22 --> T26
    T23 --> T26
    T24 --> T26
    T25 --> T26
    T03 --> T28
    T06 --> T29
    T07 --> T29
    T30 --> T33
    T31 --> T33
```
