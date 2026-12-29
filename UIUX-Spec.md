# UI/UX Design Specification — Little Memories

| Field | Value |
|---|---|
| Document Version | 1.0 |
| Status | Draft — siap direview |
| Referensi | [PRD.md](./PRD.md), [SRS.md](./SRS.md), [TDD.md](./TDD.md) |
| Bahasa | Indonesia |

## 1. Design Direction

**Blue Aesthetic Design System** — soft blue, dreamy, elegant, minimalist, warm & emotional, modern. Mobile-first. Hindari tampilan ramai/childish dan hindari pink sebagai warna dominan.

Prinsip:
- Tenang dan lapang (whitespace cukup).
- Emosional melalui tipografi, animasi halus, dan dekorasi subtle.
- Konsisten di semua halaman (landing, contribution, recipient, gift detail, management).

## 2. Color Palette

| Token | Hex | Penggunaan |
|---|---|---|
| `--primary-blue` | `#6C9FD6` | Tombol utama, highlight, elemen interaktif |
| `--sky-blue` | `#A9D0F5` | Aksen, dekorasi, border halus |
| `--ice-blue` | `#E8F3FC` | Background sekunder, card tint |
| `--deep-blue` | `#315B85` | Heading, teks penting |
| `--cloud-white` | `#F8FBFF` | Background utama |
| `--soft-navy` | `#243B53` | Teks body |

Aturan kontras: teks body `--soft-navy` di atas `--cloud-white`; teks di atas `--primary-blue` gunakan putih. Pastikan rasio kontras memenuhi WCAG AA `[PERLU VALIDASI]`.

## 3. Typography

| Peran | Font | Bobot | Ukuran (mobile → desktop) |
|---|---|---|---|
| Display/H1 | Plus Jakarta Sans / Inter | 700 | 28 → 40 px |
| H2 | Plus Jakarta Sans / Inter | 600 | 22 → 30 px |
| H3 | Plus Jakarta Sans / Inter | 600 | 18 → 22 px |
| Body | Inter | 400 | 15 → 16 px |
| Caption | Inter | 400 | 13 px |

Line-height body 1.6; heading 1.2.

## 4. Layout & Grid

- Mobile-first, single column, padding horizontal 16–20 px.
- Tablet: 2 kolom untuk grid hadiah.
- Desktop: max-width 1120 px, grid 3 kolom untuk galeri hadiah.
- Breakpoint: `sm 640px`, `md 768px`, `lg 1024px`, `xl 1280px`.

## 5. Navigation

- Landing: header minimal (logo + CTA "Buat Halaman").
- Recipient: header dengan nama penerima; navigasi kembali ke daftar hadiah.
- Contribution: header sederhana + indikator status kontribusi.
- Management: header dengan label "Dashboard Host" + status kontribusi.

## 6. Components

| Komponen | Varian | Catatan |
|---|---|---|
| Button | primary, secondary, ghost, danger | Radius 12px; primary `--primary-blue` |
| Card | default, gift, stat | Radius 16px; shadow halus |
| Input / Textarea | default, error, disabled | Border `--sky-blue`; focus `--primary-blue` |
| Select / Toggle | — | Untuk jenis hadiah & status kontribusi |
| Modal | confirm, form | Untuk konfirmasi hapus |
| Toast | success, error, info | Feedback aksi |
| Badge | visible, hidden, open, closed | Status |
| Empty State | — | Ilustrasi subtle + pesan |
| Skeleton | card, text | Loading |
| Gift Card | letter, music, photo | Preview sesuai jenis |

## 7. Interaction & Animation

- Motion halus: fade, slide-up, scale (150–300 ms, easing lembut).
- Animasi membuka hadiah: reveal bertahap, tidak berlebihan.
- Hover/tap feedback pada tombol & card.
- Hormati `prefers-reduced-motion`.

## 8. Responsive Behavior

| Elemen | Mobile | Tablet | Desktop |
|---|---|---|---|
| Grid hadiah | 1 kolom | 2 kolom | 3 kolom |
| Form | full-width | max 560px | max 560px |
| Modal | bottom sheet | center | center |
| Navigasi | compact | compact | full |

## 9. States

- **Empty State:** "Belum ada hadiah. Bagikan link kontribusi untuk mulai mengumpulkan kenangan." + ilustrasi awan/bintang subtle.
- **Loading State:** skeleton card/text; spinner pada submit.
- **Error State:** pesan jelas + tombol "Coba lagi"; error validasi inline di field.
- **Success State:** toast + animasi halus; hadiah langsung muncul.

## 10. Spesifikasi Halaman

### 10.1 Landing Page
- Hero: headline emosional, subheadline, CTA "Buat Halaman Ulang Tahun".
- Section cara kerja (3 langkah: Buat → Bagikan → Kumpulkan).
- Section fitur (surat, lagu, foto, balasan).
- Footer minimal.
- Dekorasi awan/bintang/efek cahaya subtle di background.

### 10.2 Create Page
- Form: nama penerima, tanggal, pesan pembuka.
- Validasi inline; tombol submit primary.
- Setelah sukses: tampilkan 3 link + tombol salin; peringatan simpan management link.

### 10.3 Contribution Page
- Header nama penerima + status kontribusi.
- Pemilih jenis hadiah (surat/lagu/foto) sebagai segmented control/card.
- Form dinamis sesuai jenis.
- Jika ditutup: tampilkan state "Kontribusi sudah ditutup".

### 10.4 Recipient Birthday Page
- Hero personal (nama penerima, pesan pembuka).
- Grid gift card; klik membuka detail.
- Empty state bila belum ada hadiah.

### 10.5 Gift Detail Page
- Konten sesuai jenis: surat (tipografi nyaman), foto (gallery + caption), lagu (embed + fallback link).
- Nama pengirim.
- Form balasan di bawah.

### 10.6 Management Dashboard
- Ringkasan: jumlah hadiah, status kontribusi.
- Toggle buka/tutup kontribusi.
- Daftar hadiah dengan aksi sembunyikan/tampilkan & hapus (dengan konfirmasi).
- Badge status per hadiah.

## 11. Accessibility

- Kontras teks AA.
- Fokus keyboard terlihat.
- Label & `aria-*` pada form dan tombol ikon.
- Alt text pada foto.
- Target sentuh minimal 44×44 px.

## 12. Design Tokens (Ringkasan)

```css
:root {
  --primary-blue: #6C9FD6;
  --sky-blue: #A9D0F5;
  --ice-blue: #E8F3FC;
  --deep-blue: #315B85;
  --cloud-white: #F8FBFF;
  --soft-navy: #243B53;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
}
```
