# Product Requirements Document (PRD) — Little Memories

## A. Document Overview

| Field | Value |
|---|---|
| Product Name | Little Memories |
| Document Version | 1.0 |
| Document Status | Draft — siap direview |
| Product Owner | [Nama Product Owner] |
| Document Purpose | Pedoman pengembangan produk, desain, dan pengujian Little Memories |
| Target Audience | Product Manager, UI/UX Designer, Frontend Developer, Backend Developer, Database Engineer, QA Tester |
| Bahasa | Indonesia |

### Revision History

| Versi | Tanggal | Penulis | Perubahan |
|---|---|---|---|
| 1.0 | 2026-12-29 | Product Team | Draft awal PRD |

### Catatan Metodologi

- Dokumen ini membedakan **Fakta** (berasal dari brief produk), **Asumsi** (belum divalidasi), dan **Rekomendasi** (usulan tim produk).
- Tidak ada data statistik atau hasil riset yang dikarang. Semua angka target yang belum tervalidasi ditandai `[PERLU VALIDASI]`.
- Referensi produk: https://unsaidletters.fyi/ (hanya sebagai inspirasi konsep, bukan acuan desain/implementasi).

---

## B. Executive Summary

**Little Memories** adalah platform web untuk membuat hadiah ulang tahun digital secara kolaboratif. Host membuat satu halaman ulang tahun untuk orang terdekat, lalu membagikan link kontribusi kepada teman, keluarga, dan orang terdekat. Setiap contributor dapat mengirim hadiah digital berupa surat/pesan personal, link lagu (Spotify, YouTube, dll.), dan foto kenangan beserta caption. Semua hadiah terkumpul dalam satu halaman yang dapat dibuka penerima, dan penerima dapat membalas setiap hadiah secara individual.

**Masalah yang diselesaikan:** Mengumpulkan ucapan, kenangan, dan perhatian dari banyak orang untuk seseorang yang berulang tahun biasanya tersebar di banyak chat, story, dan pesan langsung — sulit dikumpulkan, mudah hilang, dan tidak terasa sebagai satu hadiah yang utuh.

**Solusi:** Satu halaman ulang tahun personal yang dapat diisi banyak orang tanpa registrasi, dengan pengalaman membuka hadiah satu per satu yang emosional dan personal.

**Nilai utama:**
- Kolaboratif tanpa friksi (tanpa akun/login).
- Personal dan emosional.
- Satu tempat untuk semua kenangan.
- Penerima dapat membalas setiap pengirim.

**Alasan layak dikembangkan:** Kebutuhan hadiah digital personal yang mudah dibagikan dan terasa istimewa; model tanpa akun menurunkan hambatan partisipasi; stack modern (Next.js + Supabase) memungkinkan pengembangan cepat dan biaya operasional rendah.

---

## C. Problem Statement

### Masalah Utama
- Ucapan ulang tahun dari banyak orang tersebar di berbagai kanal (chat, media sosial, pesan langsung) dan tidak terorganisir.
- Tidak ada wadah tunggal yang membuat kumpulan ucapan terasa sebagai satu hadiah yang bermakna.
- Mengumpulkan kontribusi secara manual (mis. lewat Google Form) menghasilkan pengalaman yang kaku dan tidak emosional.

### Kebutuhan Pengguna
- Host: cara mudah mengumpulkan kontribusi banyak orang dalam satu halaman.
- Contributor: cara cepat mengirim pesan/foto/lagu tanpa membuat akun.
- Recipient: pengalaman membuka hadiah yang personal, dapat dinikmati di mobile, dan dapat dibalas.

### Kekurangan Solusi yang Ada
- **Asumsi [PERLU VALIDASI]:** Kartu ucapan digital umumnya statis, satu arah, dan tidak mendukung kontribusi banyak orang.
- **Asumsi [PERLU VALIDASI]:** Platform pesan/chat tidak dirancang untuk mengkurasi kenangan menjadi satu hadiah.
- **Asumsi [PERLU VALIDASI]:** Formulir pengumpulan data terasa transaksional dan kurang emosional.

### Peluang Produk
- Pengalaman "unboxing" hadiah digital yang emosional dan mobile-first.
- Model tanpa registrasi yang menurunkan hambatan partisipasi.
- Diferensiasi melalui identitas visual Blue Aesthetic yang konsisten dan fitur balasan per hadiah.

---

## D. Product Vision & Objectives

### Visi
Menjadi platform yang membantu seseorang mengumpulkan perhatian, kenangan, dan pesan dari banyak orang dalam satu hadiah digital yang personal.

### Misi
Menyediakan pengalaman membuat, mengisi, dan membuka hadiah ulang tahun digital yang personal, kolaboratif, mudah digunakan tanpa registrasi, dan nyaman di perangkat mobile.

### Tujuan Bisnis
- Menghadirkan produk MVP yang dapat digunakan end-to-end (host → contributor → recipient).
- Mendorong adopsi organik melalui pembagian link (viral loop alami).
- **Asumsi [PERLU VALIDASI]:** Target adopsi awal dan metrik pertumbuhan belum ditetapkan; perlu validasi bersama stakeholder.

### Tujuan Pengguna
- Host: membuat halaman dan mengumpulkan kontribusi dengan cepat.
- Contributor: mengirim hadiah dalam hitungan menit tanpa hambatan.
- Recipient: merasakan pengalaman membuka hadiah yang personal dan dapat membalas.

### Value Proposition
"Kumpulkan semua ucapan, kenangan, dan lagu dari orang-orang terdekat menjadi satu hadiah ulang tahun digital yang bisa dibuka dan dibalas."

### Indikator Keberhasilan Produk
| Metrik | Target | Status |
|---|---|---|
| Halaman berhasil dibuat | — | [PERLU VALIDASI] |
| Rata-rata hadiah per halaman | — | [PERLU VALIDASI] |
| Tingkat penyelesaian alur contributor | — | [PERLU VALIDASI] |
| Tingkat pembukaan hadiah oleh recipient | — | [PERLU VALIDASI] |
| Tingkat balasan recipient | — | [PERLU VALIDASI] |

---

## E. Target Users & User Personas

### 1. Host
- **Profil:** Seseorang yang merencanakan kejutan ulang tahun untuk pasangan, sahabat, atau keluarga.
- **Tujuan:** Mengumpulkan kontribusi banyak orang dalam satu halaman.
- **Kebutuhan:** Pembuatan halaman cepat, link mudah dibagikan, kontrol atas kontribusi.
- **Motivasi:** Memberikan kejutan yang berkesan dan personal.
- **Pain points:** Mengumpulkan kontribusi manual melelahkan; sulit menjaga kejutan.
- **Ekspektasi:** Halaman siap dalam beberapa menit; dapat mengelola hadiah dan menutup kontribusi.

### 2. Contributor
- **Profil:** Teman, keluarga, atau rekan dekat yang menerima link kontribusi.
- **Tujuan:** Mengirim pesan, foto, atau lagu dengan cepat.
- **Kebutuhan:** Tanpa registrasi, form sederhana, unggah foto mudah.
- **Motivasi:** Ikut berkontribusi pada kejutan untuk orang terdekat.
- **Pain points:** Proses berbelit, harus membuat akun, form rumit.
- **Ekspektasi:** Bisa mengirim dalam beberapa langkah; hadiah langsung terlihat.

### 3. Recipient
- **Profil:** Orang yang berulang tahun dan menerima link halaman.
- **Tujuan:** Membuka dan menikmati hadiah dari orang-orang terdekat.
- **Kebutuhan:** Pengalaman mobile yang nyaman, hadiah mudah dibuka satu per satu.
- **Motivasi:** Merasakan perhatian dan kenangan dari orang lain.
- **Pain points:** Pengalaman yang kaku, tidak personal, sulit dinavigasi di mobile.
- **Ekspektasi:** Pengalaman emosional, elegan, dan dapat membalas pengirim.

---

## F. User Journey & User Flow

### Journey Host
1. Membuka landing page dan memilih membuat halaman.
2. Mengisi data halaman (nama penerima, tanggal, pesan pembuka, dll.).
3. Menerima public link, contribution link, dan secret management link.
4. Membagikan contribution link kepada calon contributor.
5. Memantau hadiah masuk melalui management dashboard.
6. Menyembunyikan/menghapus hadiah bila perlu, membuka/menutup kontribusi.
7. Membagikan public link kepada recipient.

### Journey Contributor
1. Membuka contribution link.
2. Memilih jenis hadiah (surat, lagu, foto).
3. Mengisi konten dan mengirim.
4. Hadiah langsung terlihat setelah berhasil dikirim.
5. Dapat mengirim hadiah lain selama kontribusi masih dibuka.

### Journey Recipient
1. Membuka public link.
2. Melihat halaman ulang tahun dan daftar hadiah.
3. Membuka hadiah satu per satu (membaca surat, melihat foto, mendengarkan lagu).
4. Membalas hadiah secara individual.

### Journey Host (Management)
1. Membuka secret management link.
2. Melihat daftar hadiah dan status.
3. Menyembunyikan/menghapus hadiah, membuka/menutup kontribusi.

### Diagram Alur Utama

```mermaid
flowchart TD
    A[Host: Buat Halaman] --> B[Sistem: Generate Public Link, Contribution Link, Management Link]
    B --> C[Host: Bagikan Contribution Link]
    C --> D[Contributor: Buka Contribution Link]
    D --> E{Kontribusi Dibuka?}
    E -- Tidak --> F[Tampilkan pesan kontribusi ditutup]
    E -- Ya --> G[Contributor: Pilih Jenis Hadiah]
    G --> H[Kirim Surat / Lagu / Foto]
    H --> I[Hadiah Tersimpan & Langsung Terlihat]
    I --> D
    B --> J[Host: Bagikan Public Link ke Recipient]
    J --> K[Recipient: Buka Public Link]
    K --> L[Recipient: Buka Hadiah Individual]
    L --> M[Recipient: Balas Hadiah]
    B --> N[Host: Buka Management Link]
    N --> O[Host: Kelola Hadiah & Status Kontribusi]
```

---

## G. Functional Requirements

> Format tabel. Prioritas: **Must Have (M)**, **Should Have (S)**, **Could Have (C)**.

### G.1 Landing Page

| ID | Feature | Description | Role | Preconditions | Main Flow | Alt Flow | Expected Result | Acceptance Criteria | Priority |
|---|---|---|---|---|---|---|---|---|---|
| FR-LP-01 | Hero & Value Proposition | Menampilkan identitas produk, nilai utama, dan CTA membuat halaman | Semua | — | User membuka `/` | — | User memahami produk dan melihat CTA | Hero, tagline, CTA tampil; responsif mobile | M |
| FR-LP-02 | CTA Buat Halaman | Tombol menuju alur pembuatan halaman | Host | — | Klik CTA | — | Masuk ke form pembuatan | Navigasi ke `/create` berhasil | M |
| FR-LP-03 | Penjelasan Cara Kerja | Menjelaskan 3 peran (host, contributor, recipient) | Semua | — | Scroll halaman | — | User paham alur | Section cara kerja tampil | S |

### G.2 Birthday Page Creation

| ID | Feature | Description | Role | Preconditions | Main Flow | Alt Flow | Expected Result | Acceptance Criteria | Priority |
|---|---|---|---|---|---|---|---|---|---|
| FR-CR-01 | Form Buat Halaman | Input nama penerima, tanggal, pesan pembuka, tema | Host | — | Isi form → submit | Validasi gagal → tampilkan error | Halaman dibuat | Data tersimpan; validasi field wajib | M |
| FR-CR-02 | Generate Link | Sistem membuat public link, contribution link, management link | Sistem | Halaman dibuat | Generate token unik | — | 3 link tersedia | Link unik; management link hanya ditampilkan ke host | M |
| FR-CR-03 | Batas Satu Halaman per Host | Satu host hanya dapat membuat satu halaman | Sistem | Host sudah punya halaman | Coba buat lagi | Tampilkan pesan | Ditolak | Sistem menolak pembuatan kedua | M |
| FR-CR-04 | Simpan Management Link | Host mendapat secret management link | Host | Halaman dibuat | Tampilkan & sarankan simpan | — | Host dapat mengakses dashboard | Link dapat dibuka kembali | M |

### G.3 Contribution System

| ID | Feature | Description | Role | Preconditions | Main Flow | Alt Flow | Expected Result | Acceptance Criteria | Priority |
|---|---|---|---|---|---|---|---|---|---|
| FR-CN-01 | Akses Contribution Link | Contributor membuka link kontribusi | Contributor | Link valid | Buka link | Link invalid → 404 | Form kontribusi tampil | Halaman kontribusi tampil | M |
| FR-CN-02 | Pilih Jenis Hadiah | Pilih surat, lagu, atau foto | Contributor | Kontribusi dibuka | Pilih jenis | — | Form sesuai jenis | 3 jenis tersedia | M |
| FR-CN-03 | Kirim Hadiah | Contributor mengirim hadiah | Contributor | Kontribusi dibuka | Isi → submit | Validasi gagal → error | Hadiah tersimpan & langsung terlihat | Hadiah muncul di halaman | M |
| FR-CN-04 | Multi Hadiah per Contributor | Satu contributor dapat mengirim >1 hadiah | Contributor | Kontribusi dibuka | Kirim lagi | — | Hadiah bertambah | Tidak ada batas 1 hadiah | S |
| FR-CN-05 | Kontribusi Ditutup | Jika host menutup kontribusi, pengiriman baru ditolak | Sistem | Kontribusi ditutup | Contributor submit | — | Ditolak dengan pesan | Form menampilkan status ditutup | M |

### G.4 Letter System

| ID | Feature | Description | Role | Preconditions | Main Flow | Alt Flow | Expected Result | Acceptance Criteria | Priority |
|---|---|---|---|---|---|---|---|---|---|
| FR-LT-01 | Tulis Surat | Input judul & isi surat | Contributor | Kontribusi dibuka | Tulis → kirim | Kosong → error | Surat tersimpan | Isi wajib; batas panjang divalidasi | M |
| FR-LT-02 | Nama Pengirim | Contributor mengisi nama | Contributor | — | Isi nama | — | Nama tampil di hadiah | Nama wajib | M |

### G.5 Music Integration

| ID | Feature | Description | Role | Preconditions | Main Flow | Alt Flow | Expected Result | Acceptance Criteria | Priority |
|---|---|---|---|---|---|---|---|---|---|
| FR-MU-01 | Kirim Link Lagu | Contributor menempelkan URL Spotify/YouTube | Contributor | Kontribusi dibuka | Tempel URL → kirim | URL invalid → error | Link tersimpan | Validasi domain yang didukung | M |
| FR-MU-02 | Preview Lagu | Menampilkan embed/preview lagu | Recipient | Hadiah lagu ada | Buka hadiah | Embed gagal → tampilkan link | Lagu dapat diputar/dibuka | Embed atau link fallback tampil | S |

### G.6 Photo Upload & Gallery

| ID | Feature | Description | Role | Preconditions | Main Flow | Alt Flow | Expected Result | Acceptance Criteria | Priority |
|---|---|---|---|---|---|---|---|---|---|
| FR-PH-01 | Upload Foto | Contributor mengunggah foto | Contributor | Kontribusi dibuka | Pilih file → upload | File invalid → error | Foto tersimpan | Validasi tipe & ukuran | M |
| FR-PH-02 | Caption Foto | Contributor menambah caption | Contributor | Foto diunggah | Isi caption | — | Caption tampil | Caption opsional/wajib sesuai aturan | M |
| FR-PH-03 | Galeri Foto | Menampilkan foto dalam galeri | Recipient | Foto ada | Buka halaman | — | Foto tampil rapi | Responsif mobile | S |

### G.7 Recipient Birthday Page

| ID | Feature | Description | Role | Preconditions | Main Flow | Alt Flow | Expected Result | Acceptance Criteria | Priority |
|---|---|---|---|---|---|---|---|---|---|
| FR-RP-01 | Tampilkan Halaman | Menampilkan halaman ulang tahun | Recipient | Public link valid | Buka link | Link invalid → 404 | Halaman tampil | Data halaman & hadiah tampil | M |
| FR-RP-02 | Daftar Hadiah | Menampilkan semua hadiah yang tidak disembunyikan | Recipient | Halaman ada | Buka halaman | — | Daftar hadiah tampil | Hadiah tersembunyi tidak tampil | M |
| FR-RP-03 | Empty State | Tampilan saat belum ada hadiah | Recipient | Belum ada hadiah | Buka halaman | — | Pesan kosong yang ramah | Empty state tampil | S |

### G.8 Gift Detail Page

| ID | Feature | Description | Role | Preconditions | Main Flow | Alt Flow | Expected Result | Acceptance Criteria | Priority |
|---|---|---|---|---|---|---|---|---|---|
| FR-GD-01 | Buka Hadiah Individual | Membuka satu hadiah | Recipient | Hadiah ada | Klik hadiah | — | Detail hadiah tampil | Konten sesuai jenis | M |
| FR-GD-02 | Tampilkan Konten | Menampilkan surat/foto/lagu | Recipient | Hadiah ada | Buka detail | — | Konten tampil | Semua jenis didukung | M |

### G.9 Reply System

| ID | Feature | Description | Role | Preconditions | Main Flow | Alt Flow | Expected Result | Acceptance Criteria | Priority |
|---|---|---|---|---|---|---|---|---|---|
| FR-RY-01 | Balas Hadiah | Recipient membalas hadiah individual | Recipient | Hadiah ada | Tulis balasan → kirim | Kosong → error | Balasan tersimpan | Balasan terhubung ke satu hadiah | M |
| FR-RY-02 | Lihat Balasan | Balasan tampil pada hadiah | Recipient/Host | Balasan ada | Buka hadiah | — | Balasan tampil | Balasan terlihat | S |

### G.10 Host Management Dashboard

| ID | Feature | Description | Role | Preconditions | Main Flow | Alt Flow | Expected Result | Acceptance Criteria | Priority |
|---|---|---|---|---|---|---|---|---|---|
| FR-MG-01 | Akses Dashboard | Host membuka management link | Host | Management link valid | Buka link | Invalid → 404 | Dashboard tampil | Hanya via management link | M |
| FR-MG-02 | Lihat Hadiah | Melihat daftar hadiah | Host | Dashboard terbuka | Buka dashboard | — | Daftar hadiah tampil | Semua hadiah terlihat | M |
| FR-MG-03 | Sembunyikan Hadiah | Menyembunyikan hadiah dari publik | Host | Hadiah ada | Klik sembunyikan | — | Hadiah tidak tampil di publik | Status tersembunyi tersimpan | M |
| FR-MG-04 | Hapus Hadiah | Menghapus hadiah | Host | Hadiah ada | Klik hapus → konfirmasi | Batal → tidak berubah | Hadiah terhapus | Konfirmasi sebelum hapus | M |
| FR-MG-05 | Buka/Tutup Kontribusi | Mengubah status kontribusi | Host | Dashboard terbuka | Toggle status | — | Status berubah | Contributor ditolak saat ditutup | M |

### G.11 Page Access & Security

| ID | Feature | Description | Role | Preconditions | Main Flow | Alt Flow | Expected Result | Acceptance Criteria | Priority |
|---|---|---|---|---|---|---|---|---|---|
| FR-SC-01 | Public Link | Akses halaman tanpa auth | Recipient | Link valid | Buka link | — | Halaman tampil | Tidak perlu login | M |
| FR-SC-02 | Contribution Link | Akses kontribusi tanpa auth | Contributor | Link valid | Buka link | — | Form tampil | Tidak perlu login | M |
| FR-SC-03 | Secret Management Link | Akses dashboard hanya dengan token rahasia | Host | Token valid | Buka link | Token invalid → 404 | Dashboard tampil | Token tidak dapat ditebak | M |
| FR-SC-04 | Token Hashing | Token disimpan dalam bentuk hash | Sistem | — | — | — | Token aman | Token tidak tersimpan plaintext | M |

---

## H. Non-Functional Requirements

| ID | Kategori | Requirement | Target | Status |
|---|---|---|---|---|
| NFR-PF-01 | Performance | Waktu muat halaman awal (mobile) | < 3 detik pada jaringan 4G | [PERLU VALIDASI] |
| NFR-PF-02 | Performance | Respons API | < 500 ms (p95) | [PERLU VALIDASI] |
| NFR-SC-01 | Security | Token management tidak dapat ditebak | Entropi ≥ 128 bit | Rekomendasi |
| NFR-SC-02 | Security | Validasi upload file | Tipe & ukuran dibatasi | Rekomendasi |
| NFR-SC-03 | Security | Rate limiting endpoint publik | Batas per IP/waktu | [PERLU VALIDASI] |
| NFR-PR-01 | Privacy | Data pribadi minimal | Hanya data yang diperlukan | Rekomendasi |
| NFR-PR-02 | Privacy | Data dapat dihapus oleh host | Hapus hadiah/halaman | Rekomendasi |
| NFR-AV-01 | Availability | Uptime layanan | 99% (target awal) | [PERLU VALIDASI] |
| NFR-SL-01 | Scalability | Mendukung banyak halaman & hadiah | Horizontal scaling via Vercel/Supabase | Rekomendasi |
| NFR-AC-01 | Accessibility | Kontras teks & navigasi keyboard | WCAG 2.1 AA (target) | [PERLU VALIDASI] |
| NFR-RS-01 | Responsive | Mobile-first, breakpoint tablet/desktop | Semua halaman | Wajib |
| NFR-MT-01 | Maintainability | Kode TypeScript, struktur modular | Lint & type check bersih | Wajib |
| NFR-DI-01 | Data Integrity | Relasi & constraint database | FK & constraint aktif | Wajib |

---

## I. Business Rules

| ID | Aturan |
|---|---|
| BR-01 | Tidak ada sistem akun, login, maupun registrasi. |
| BR-02 | Satu host dapat membuat satu halaman ulang tahun. |
| BR-03 | Satu halaman dapat menerima hadiah dari banyak orang. |
| BR-04 | Satu contributor dapat mengirim lebih dari satu hadiah. |
| BR-05 | Contributor tidak harus login. |
| BR-06 | Hadiah langsung terlihat setelah berhasil dikirim. |
| BR-07 | Pengiriman hadiah dapat dilakukan kapan saja selama host belum menutup kontribusi. |
| BR-08 | Penerima dapat membalas setiap hadiah secara terpisah. |
| BR-09 | Host mendapatkan secret management link. |
| BR-10 | Management link hanya boleh diketahui host. |
| BR-11 | Public link dan contribution link dapat dibagikan kepada siapa saja. |
| BR-12 | Host dapat menghapus atau menyembunyikan hadiah. |
| BR-13 | Host dapat membuka dan menutup kontribusi. |
| BR-14 | Hadiah terhubung dengan satu birthday page. |
| BR-15 | Balasan terhubung dengan satu gift. |
| BR-16 | Halaman yang ditutup tidak menerima hadiah baru. |
| BR-17 | Hadiah yang disembunyikan tidak tampil pada halaman publik. |

---

## J. Data Requirements

### Entitas & Tabel

| Tabel | Fungsi | Primary Key | Foreign Key | Constraints | Index |
|---|---|---|---|---|---|
| `birthday_pages` | Menyimpan data halaman ulang tahun | `id` | — | `host_token_hash` unik; `status` (open/closed) | `host_token_hash`, `public_slug` |
| `page_access` | Menyimpan token akses (public/contribution/management) | `id` | `page_id` → `birthday_pages.id` | `token_hash` unik; `type` enum | `token_hash`, `page_id` |
| `gifts` | Menyimpan hadiah | `id` | `page_id` → `birthday_pages.id` | `type` enum (letter/music/photo); `visibility` (visible/hidden) | `page_id`, `visibility` |
| `gift_photos` | Menyimpan foto hadiah | `id` | `gift_id` → `gifts.id` | `storage_path` wajib | `gift_id` |
| `gift_replies` | Menyimpan balasan recipient | `id` | `gift_id` → `gifts.id` | `content` wajib | `gift_id` |
| `gift_events` | Log aktivitas hadiah | `id` | `gift_id` → `gifts.id` | `event_type` enum | `gift_id`, `created_at` |

### Relasi
- `birthday_pages` 1 — N `page_access`
- `birthday_pages` 1 — N `gifts`
- `gifts` 1 — N `gift_photos`
- `gifts` 1 — N `gift_replies`
- `gifts` 1 — N `gift_events`

### ERD

```mermaid
erDiagram
    birthday_pages ||--o{ page_access : has
    birthday_pages ||--o{ gifts : receives
    gifts ||--o{ gift_photos : contains
    gifts ||--o{ gift_replies : has
    gifts ||--o{ gift_events : logs

    birthday_pages {
        uuid id PK
        string recipient_name
        date birthday_date
        text opening_message
        string public_slug
        string host_token_hash
        string status
        timestamp created_at
    }
    page_access {
        uuid id PK
        uuid page_id FK
        string token_hash
        string type
        timestamp created_at
    }
    gifts {
        uuid id PK
        uuid page_id FK
        string type
        string sender_name
        text content
        string music_url
        string visibility
        timestamp created_at
    }
    gift_photos {
        uuid id PK
        uuid gift_id FK
        string storage_path
        text caption
    }
    gift_replies {
        uuid id PK
        uuid gift_id FK
        text content
        timestamp created_at
    }
    gift_events {
        uuid id PK
        uuid gift_id FK
        string event_type
        timestamp created_at
    }
```

> Catatan: SQL final tidak dibuat pada tahap ini; skema di atas adalah rancangan konseptual.

---

## K. UI/UX Requirements

### Design Direction
Minimalist, warm, romantic, elegant, modern, emotional. **Blue Aesthetic Design System** sebagai identitas visual utama.

### Color Palette
| Token | Hex | Penggunaan |
|---|---|---|
| Primary Blue | `#6C9FD6` | Tombol, highlight, elemen interaktif |
| Sky Blue | `#A9D0F5` | Aksen, dekorasi |
| Ice Blue | `#E8F3FC` | Background sekunder |
| Deep Blue | `#315B85` | Heading, teks penting |
| Cloud White | `#F8FBFF` | Background utama |
| Soft Navy | `#243B53` | Teks body |

### Design Rules
1. Blue sebagai warna identitas utama.
2. Hindari pink sebagai warna dominan.
3. Background utama putih kebiruan.
4. Soft blue untuk tombol/highlight/interaktif.
5. Deep blue untuk heading & teks penting.
6. Dekorasi awan, bintang, efek cahaya secara subtle.
7. Kontras teks tetap mudah dibaca.
8. Mobile-first & responsive.
9. Konsisten di semua halaman.
10. Hindari tampilan ramai/childish.

### Typography
- Heading: font sans-serif modern dengan bobot tebal (mis. Inter/Plus Jakarta Sans).
- Body: sans-serif dengan keterbacaan tinggi.
- Skala tipografi responsif.

### Layout & Navigation
- Mobile-first, single-column di mobile, grid di desktop.
- Navigasi sederhana; CTA jelas.
- Konsistensi header/footer di semua halaman.

### Components
- Button (primary/secondary/ghost), Card, Input, Textarea, Modal, Toast, Badge, Avatar, Empty State, Skeleton Loader.

### Interaction & Animation
- Motion halus (fade, slide, scale) menggunakan Motion.
- Animasi membuka hadiah yang emosional namun tidak berlebihan.
- Hormati `prefers-reduced-motion`.

### Responsive Behavior
- Breakpoint: mobile (<640px), tablet (640–1024px), desktop (>1024px).

### States
- **Empty State:** pesan ramah + ilustrasi subtle.
- **Loading State:** skeleton/spinner.
- **Error State:** pesan jelas + aksi retry.
- **Success State:** konfirmasi + animasi halus.

---

## L. System Architecture

### Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase PostgreSQL + Supabase Storage
- Motion, Lucide React
- Vercel

### Frontend Architecture
- App Router dengan server components untuk data fetching dan client components untuk interaksi.
- Design system terpusat (token warna, komponen reusable).
- State management minimal; utamakan server state.

### Backend Architecture
- Route handlers / server actions Next.js untuk API.
- Supabase sebagai database & storage.
- Validasi input di server (trust boundary).

### API Requirements
- REST-style route handlers di Next.js.
- Autentikasi berbasis token (public/contribution/management) tanpa akun.

### Database Architecture
- PostgreSQL via Supabase; RLS untuk proteksi akses.
- Tabel sesuai bagian J.

### File Storage
- Supabase Storage untuk foto; bucket dengan kebijakan akses terbatas.
- Validasi tipe & ukuran file.

### External Integrations
- Embed Spotify/YouTube untuk lagu.
- Vercel untuk deployment.

### Deployment Architecture
- Vercel (frontend + API), Supabase (DB + storage).
- Environment variables untuk kredensial.

### Alasan Pemilihan Teknologi
- Next.js: SSR/SSG, routing modern, ekosistem besar.
- Supabase: PostgreSQL + storage + RLS dalam satu platform.
- Tailwind: pengembangan UI cepat & konsisten.
- Motion: animasi halus.
- Vercel: deployment mudah & skalabel.

---

## M. API Requirements

| Method | Endpoint | Purpose | Request Body | Response | Auth | Validation | Error |
|---|---|---|---|---|---|---|---|
| POST | `/api/pages` | Buat halaman | recipientName, birthdayDate, openingMessage | page + links | — | field wajib | 400, 409 |
| GET | `/api/pages/:slug` | Ambil halaman publik | — | page + gifts | public | slug valid | 404 |
| GET | `/api/contribute/:token` | Ambil info kontribusi | — | page info + status | contribution token | token valid | 404, 403 |
| POST | `/api/contribute/:token/gifts` | Kirim hadiah | type, senderName, content, musicUrl, photo | gift | contribution token | validasi per jenis | 400, 403 |
| POST | `/api/gifts/:id/replies` | Balas hadiah | content | reply | public | content wajib | 400, 404 |
| GET | `/api/manage/:token` | Ambil dashboard | — | page + gifts | management token | token valid | 404 |
| PATCH | `/api/manage/:token/gifts/:id` | Sembunyikan/tampilkan hadiah | visibility | gift | management token | enum valid | 400, 404 |
| DELETE | `/api/manage/:token/gifts/:id` | Hapus hadiah | — | ok | management token | token valid | 404 |
| PATCH | `/api/manage/:token/status` | Buka/tutup kontribusi | status | page | management token | enum valid | 400, 404 |

> Tidak ada implementasi kode pada tahap ini.

---

## N. Security & Privacy Requirements

| Ancaman | Risiko | Mitigasi |
|---|---|---|
| Management token bocor/ditebak | Akses dashboard ilegal | Token acak entropi tinggi; simpan hash; rate limit |
| Token plaintext di DB | Kebocoran saat DB compromise | Hash token (mis. SHA-256) |
| Akses data tanpa izin | Data halaman/hadiah terekspos | RLS + validasi token di server |
| Upload file berbahaya | Malware/XSS | Validasi MIME, ukuran, sanitasi nama file |
| Spam hadiah | Konten sampah | Rate limiting per IP/token |
| XSS pada konten | Eksekusi script | Escape/sanitasi output; CSP |
| Data pribadi berlebih | Pelanggaran privasi | Minimalisasi data; kebijakan retensi |
| Penghapusan data | Data tertinggal | Hapus hadiah/foto terkait saat dihapus |

### Prinsip
- Secret management token hanya diketahui host.
- Public & contribution link boleh dibagikan.
- Tidak ada akun → autentikasi berbasis token.
- RLS di Supabase untuk membatasi akses langsung ke DB.

---

## O. Scope Definition

### MVP
- Landing page.
- Pembuatan halaman + generate 3 link.
- Contribution system (surat, lagu, foto).
- Recipient page + gift detail.
- Reply system.
- Management dashboard (lihat, sembunyikan, hapus, buka/tutup kontribusi).
- Akses berbasis token + hashing.
- Blue Aesthetic Design System.

### Future Development
- Tema/varian visual tambahan.
- Notifikasi email/WhatsApp.
- Analitik halaman.
- Kustomisasi domain.
- Multi-bahasa.
- Moderasi konten otomatis.
- Ekspor halaman menjadi kenang-kenangan.

---

## P. Acceptance Criteria & Definition of Done

### Definition of Done
- Semua FR Must Have terimplementasi & teruji.
- Lint & type check bersih.
- Responsif mobile-first.
- Tidak ada celah keamanan kritis (token, upload, XSS).
- Dokumentasi API & skema diperbarui.

### Skenario Uji Utama
1. **Host:** membuat halaman → mendapat 3 link → membagikan contribution link.
2. **Contributor:** membuka contribution link → mengirim surat, lagu, foto → hadiah langsung terlihat.
3. **Recipient:** membuka public link → membuka hadiah → membalas hadiah.
4. **Host:** membuka management link → menyembunyikan/menghapus hadiah → menutup kontribusi → contributor ditolak.
5. **Keamanan:** management link tidak dapat diakses tanpa token valid; hadiah tersembunyi tidak tampil di publik.

---

## Q. Risks & Assumptions

| Kategori | Risiko/Asumsi | Mitigasi |
|---|---|---|
| Technical | Embed lagu pihak ketiga gagal | Fallback link |
| Technical | Batas ukuran storage | Validasi & kompresi |
| Security | Token management bocor | Hash, rate limit, entropi tinggi |
| Security | Spam/abuse | Rate limiting, moderasi host |
| Product | Adopsi rendah | Validasi kebutuhan, iterasi UX |
| UX | Pengalaman mobile kurang nyaman | Mobile-first, uji pengguna |
| Operational | Biaya storage meningkat | Kebijakan retensi, monitoring |
| Assumption | Pengguna mau berkontribusi tanpa akun | Validasi riset pengguna |
| Assumption | Embed lagu dapat diandalkan | Uji integrasi |

---

## R. Development Roadmap

| Phase | Fokus | Deliverable |
|---|---|---|
| Phase 1: Foundation | Setup Next.js, Tailwind, Supabase, design system | Proyek berjalan, token warna & komponen dasar |
| Phase 2: Core Features | Pembuatan halaman, contribution system, storage | Host dapat membuat halaman; contributor dapat mengirim hadiah |
| Phase 3: Recipient Experience | Recipient page, gift detail, reply | Recipient dapat membuka & membalas hadiah |
| Phase 4: Management & Security | Dashboard, token hashing, RLS, rate limiting | Host dapat mengelola; keamanan dasar aktif |
| Phase 5: Testing & Deployment | QA, uji end-to-end, deploy Vercel | Produk live & terverifikasi |

> Estimasi waktu tidak ditentukan tanpa asumsi kapasitas tim yang tervalidasi.

---

## Catatan Ambiguitas & Rekomendasi

1. **Batas satu halaman per host tanpa akun:** Bagaimana sistem mengenali "host yang sama" tanpa login? **Rekomendasi:** identifikasi berbasis token management yang disimpan host; perlu keputusan produk apakah pembatasan berbasis perangkat/cookie atau token.
2. **Visibilitas hadiah langsung:** BR-06 menyatakan hadiah langsung terlihat, namun host dapat menyembunyikan (BR-12). **Rekomendasi:** hadiah default `visible`, host dapat mengubah ke `hidden`.
3. **Balasan recipient:** Apakah balasan terlihat oleh contributor? **Rekomendasi:** balasan tampil di halaman hadiah; perlu keputusan apakah contributor dapat melihatnya.
4. **Moderasi konten:** Tanpa akun, risiko spam/konten tidak pantas. **Rekomendasi:** rate limiting + kontrol host (sembunyikan/hapus) untuk MVP.

