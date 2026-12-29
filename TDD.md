# Technical Design Document (TDD) — Little Memories

| Field | Value |
|---|---|
| Document Version | 2.0 |
| Status | Draft — siap direview |
| Referensi | [PRD.md](./PRD.md), [SRS.md](./SRS.md), [UIUX-Spec.md](./UIUX-Spec.md) |
| Peran | Senior Software Architect & Technical Lead |
| Bahasa | Indonesia |

> Dokumen ini adalah pedoman implementasi untuk AI coding agent. Tidak berisi kode aplikasi; SQL di bawah adalah rancangan skema (DDL) yang siap dijalankan setelah disetujui.

## 1. Ringkasan Teknis

Little Memories dibangun dengan **Next.js App Router + TypeScript**, **Tailwind CSS**, **Supabase (PostgreSQL + Storage)**, **Motion**, **Lucide React**, dan dideploy di **Vercel**. Sistem tanpa akun; otorisasi berbasis token (public, contribution, management) yang disimpan sebagai hash.

## 2. Arsitektur Sistem

### 2.1 Diagram Arsitektur

```mermaid
flowchart LR
    U[Browser Mobile/Desktop] --> N[Next.js App Router di Vercel]
    N --> R[Route Handlers / Server Actions]
    R --> DB[(Supabase PostgreSQL)]
    R --> ST[(Supabase Storage)]
    N --> EX[Embed Spotify/YouTube]
    R --> H[Token Hashing & Validasi]
```

### 2.2 Frontend Architecture
- **App Router**: server components untuk fetch data, client components untuk interaksi (form, animasi, modal).
- **Design system**: token warna & komponen reusable di `components/ui`.
- **State**: minimal; server state via fetch/server actions; client state lokal untuk form.
- **Routing**:
  - `/` landing
  - `/create` buat halaman
  - `/p/[slug]` halaman recipient
  - `/p/[slug]/gift/[giftId]` detail hadiah
  - `/c/[token]` contribution page
  - `/manage/[token]` management dashboard

### 2.3 Backend Architecture
- Route handlers Next.js (`app/api/**/route.ts`) sebagai API.
- Validasi input di server (trust boundary) dengan skema validasi (mis. Zod).
- Logika token: generate acak entropi tinggi → simpan hash → validasi dengan hash.

### 2.4 Database Architecture
- PostgreSQL Supabase; RLS aktif.
- Skema sesuai bagian 4.

### 2.5 File Storage
- Supabase Storage bucket `gift-photos`.
- Path: `gifts/{giftId}/{filename}`.
- Validasi MIME & ukuran sebelum upload; akses via signed URL / kebijakan bucket.

### 2.6 External Integrations
- Embed Spotify/YouTube (iframe) dengan fallback link.

### 2.7 Deployment Architecture
- Vercel: frontend + API.
- Supabase: DB + storage.
- Env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server-only).

## 3. Desain Database

### 3.1 ERD

```mermaid
erDiagram
    birthday_pages ||--o{ page_access : has
    birthday_pages ||--o{ gifts : receives
    gifts ||--o{ gift_photos : contains
    gifts ||--o{ gift_replies : has
    gifts ||--o{ gift_events : logs

    birthday_pages {
        uuid id PK
        text recipient_name
        date birthday_date
        text opening_message
        text public_slug
        text host_token_hash
        text status
        timestamptz created_at
    }
    page_access {
        uuid id PK
        uuid page_id FK
        text token_hash
        text type
        timestamptz created_at
    }
    gifts {
        uuid id PK
        uuid page_id FK
        text type
        text sender_name
        text content
        text music_url
        text visibility
        timestamptz created_at
    }
    gift_photos {
        uuid id PK
        uuid gift_id FK
        text storage_path
        text caption
    }
    gift_replies {
        uuid id PK
        uuid gift_id FK
        text content
        timestamptz created_at
    }
    gift_events {
        uuid id PK
        uuid gift_id FK
        text event_type
        timestamptz created_at
    }
```

### 3.2 Rancangan DDL (PostgreSQL)

```sql
create extension if not exists pgcrypto;

create table birthday_pages (
  id uuid primary key default gen_random_uuid(),
  recipient_name text not null check (char_length(recipient_name) between 1 and 80),
  birthday_date date not null,
  opening_message text check (char_length(opening_message) <= 1000),
  public_slug text not null unique,
  host_token_hash text not null unique,
  status text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now()
);

create table page_access (
  id uuid primary key default gen_random_uuid(),
  page_id uuid not null references birthday_pages(id) on delete cascade,
  token_hash text not null unique,
  type text not null check (type in ('public','contribution','management')),
  created_at timestamptz not null default now()
);

create table gifts (
  id uuid primary key default gen_random_uuid(),
  page_id uuid not null references birthday_pages(id) on delete cascade,
  type text not null check (type in ('letter','music','photo')),
  sender_name text not null check (char_length(sender_name) between 1 and 80),
  content text check (char_length(content) <= 5000),
  music_url text,
  visibility text not null default 'visible' check (visibility in ('visible','hidden')),
  created_at timestamptz not null default now(),
  check (
    (type = 'letter' and content is not null) or
    (type = 'music'  and music_url is not null) or
    (type = 'photo')
  )
);

create table gift_photos (
  id uuid primary key default gen_random_uuid(),
  gift_id uuid not null references gifts(id) on delete cascade,
  storage_path text not null,
  caption text check (char_length(caption) <= 500)
);

create table gift_replies (
  id uuid primary key default gen_random_uuid(),
  gift_id uuid not null references gifts(id) on delete cascade,
  content text not null check (char_length(content) between 1 and 2000),
  created_at timestamptz not null default now()
);

create table gift_events (
  id uuid primary key default gen_random_uuid(),
  gift_id uuid not null references gifts(id) on delete cascade,
  event_type text not null check (event_type in ('created','hidden','shown','deleted','replied')),
  created_at timestamptz not null default now()
);

create index idx_pages_public_slug on birthday_pages(public_slug);
create index idx_pages_host_token on birthday_pages(host_token_hash);
create index idx_access_token on page_access(token_hash);
create index idx_access_page on page_access(page_id);
create index idx_gifts_page_visibility on gifts(page_id, visibility);
create index idx_photos_gift on gift_photos(gift_id);
create index idx_replies_gift on gift_replies(gift_id);
create index idx_events_gift_created on gift_events(gift_id, created_at);
```

### 3.3 RLS Policies

```sql
alter table birthday_pages enable row level security;
alter table page_access enable row level security;
alter table gifts enable row level security;
alter table gift_photos enable row level security;
alter table gift_replies enable row level security;
alter table gift_events enable row level security;

-- Anon: baca halaman publik via slug
create policy "anon read public page" on birthday_pages
  for select to anon using (true);

-- Anon: baca hadiah visible
create policy "anon read visible gifts" on gifts
  for select to anon using (visibility = 'visible');

-- Anon: baca foto & balasan dari hadiah visible
create policy "anon read photos of visible gifts" on gift_photos
  for select to anon using (
    exists (select 1 from gifts g where g.id = gift_id and g.visibility = 'visible')
  );
create policy "anon read replies of visible gifts" on gift_replies
  for select to anon using (
    exists (select 1 from gifts g where g.id = gift_id and g.visibility = 'visible')
  );

-- page_access & gift_events: tidak ada policy anon (hanya service role)
-- Semua write (insert/update/delete) hanya via service role di server setelah validasi token.
```

> Catatan: `birthday_pages` berisi `host_token_hash`; untuk MVP, baca publik sebaiknya lewat view/kolom terbatas (tanpa `host_token_hash`) atau server component yang memilih kolom eksplisit. Rekomendasi: buat view `public_pages` tanpa kolom sensitif dan arahkan policy ke view tersebut.

### 3.4 Aturan Integritas
- `gifts.page_id` → `birthday_pages.id` (cascade).
- `gift_photos.gift_id`, `gift_replies.gift_id`, `gift_events.gift_id` → `gifts.id` (cascade).
- Hapus halaman → hapus semua hadiah, foto, balasan, event.
- Hapus hadiah → hapus foto, balasan, event terkait.

## 4. Desain API

> Semua endpoint divalidasi di server. Token dikirim via path/header; tidak ada sesi login.

| Method | Endpoint | Purpose | Request | Response | Auth | Error |
|---|---|---|---|---|---|---|
| POST | `/api/pages` | Buat halaman | `{recipientName, birthdayDate, openingMessage}` | `{page, links:{public,contribution,management}}` | — | 400, 409 |
| GET | `/api/pages/[slug]` | Halaman publik | — | `{page, gifts[]}` | public | 404 |
| GET | `/api/contribute/[token]` | Info kontribusi | — | `{page, status}` | contribution token | 404, 403 |
| POST | `/api/contribute/[token]/gifts` | Kirim hadiah | `{type, senderName, content?, musicUrl?, photo?}` | `{gift}` | contribution token | 400, 403 |
| POST | `/api/gifts/[id]/replies` | Balas hadiah | `{content}` | `{reply}` | public | 400, 404 |
| GET | `/api/manage/[token]` | Dashboard | — | `{page, gifts[]}` | management token | 404 |
| PATCH | `/api/manage/[token]/gifts/[id]` | Ubah visibility | `{visibility}` | `{gift}` | management token | 400, 404 |
| DELETE | `/api/manage/[token]/gifts/[id]` | Hapus hadiah | — | `{ok:true}` | management token | 404 |
| PATCH | `/api/manage/[token]/status` | Buka/tutup kontribusi | `{status}` | `{page}` | management token | 400, 404 |

### 4.1 Validasi Umum
- `recipientName`, `senderName`, `content` wajib & dibatasi panjang.
- `musicUrl` harus domain Spotify/YouTube.
- `photo` MIME image/*, ukuran maksimum (mis. 5 MB) `[PERLU VALIDASI]`.
- `type`, `visibility`, `status` harus enum valid.

### 4.2 Format Error
```json
{ "error": { "code": "VALIDATION_ERROR", "message": "..." } }
```

## 5. Alur Teknis Utama

### 5.1 Pembuatan Halaman
1. Validasi input.
2. Generate `public_slug` + 3 token acak (entropi ≥128 bit).
3. Simpan halaman + hash token di `page_access`.
4. Kembalikan link (management token hanya sekali ditampilkan).

### 5.2 Pengiriman Hadiah
1. Validasi contribution token → dapat `page_id`.
2. Cek `status === 'open'`.
3. Validasi payload per jenis; upload foto ke Storage bila ada.
4. Simpan `gifts` (+ `gift_photos`), catat `gift_events`.
5. Kembalikan hadiah (langsung visible).

### 5.3 Balasan
1. Validasi `gift_id` ada & visible.
2. Simpan `gift_replies`.

### 5.4 Manajemen
1. Validasi management token.
2. Operasi visibility/delete/status; catat `gift_events`.

## 6. Keamanan Teknis

| Area | Implementasi |
|---|---|
| Token | Acak kriptografis; simpan SHA-256 hash; bandingkan hash |
| Otorisasi | Validasi token di server tiap request |
| RLS | Aktif; anon hanya baca data publik |
| Upload | Validasi MIME & ukuran; sanitasi nama file |
| Rate limit | Per IP/token pada endpoint publik `[PERLU VALIDASI]` |
| XSS | Escape output; CSP; hindari `dangerouslySetInnerHTML` |
| Secret | Service role key hanya server-side |

## 7. Performa & Skalabilitas
- Server components + caching data publik.
- Index pada kolom lookup (`public_slug`, `token_hash`, `page_id`).
- Gambar dioptimasi (`next/image`).
- Target: muat < 3 dtk, API < 500 ms p95 `[PERLU VALIDASI]`.

## 8. Struktur Folder Project

```
app/
  (marketing)/page.tsx
  create/page.tsx
  p/[slug]/page.tsx
  p/[slug]/gift/[giftId]/page.tsx
  c/[token]/page.tsx
  manage/[token]/page.tsx
  api/
    pages/route.ts
    pages/[slug]/route.ts
    contribute/[token]/route.ts
    contribute/[token]/gifts/route.ts
    gifts/[id]/replies/route.ts
    manage/[token]/route.ts
    manage/[token]/gifts/[id]/route.ts
    manage/[token]/status/route.ts
  layout.tsx
  globals.css
components/
  ui/            # Button, Card, Input, Modal, Toast, Badge, Skeleton, EmptyState
  features/      # landing, create, contribute, recipient, gift-detail, manage
lib/
  supabase/
    client.ts    # browser client (anon)
    server.ts    # server client (service role)
  tokens.ts      # generate & hash token
  validation.ts  # skema validasi (Zod)
  types.ts       # tipe domain
supabase/
  migrations/    # DDL + RLS
  seed.sql
```

## 9. Keputusan Teknis & Trade-off

| Keputusan | Alasan | Trade-off |
|---|---|---|
| Token hash di DB | Aman saat DB compromise | Tidak bisa menampilkan ulang token |
| Tanpa akun | Hambatan partisipasi rendah | Perlu rate limit & moderasi |
| Supabase | DB+storage+RLS satu platform | Ketergantungan vendor |
| Server-side validation | Trust boundary | Sedikit latensi |
| Free tier Vercel + Supabase | Biaya Rp0 | Batas kuota; perlu monitoring |
