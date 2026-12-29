# Software Requirements Specification (SRS) — Little Memories

| Field | Value |
|---|---|
| Document Version | 1.0 |
| Status | Draft — siap direview |
| Referensi | [PRD.md](./PRD.md) v1.0 |
| Standar | IEEE 830 (adaptasi) |
| Bahasa | Indonesia |

## 1. Pendahuluan

### 1.1 Tujuan
Dokumen ini menetapkan kebutuhan perangkat lunak Little Memories secara terukur dan dapat diuji, sebagai turunan langsung dari PRD. Menjadi acuan developer, QA, dan desainer.

### 1.2 Ruang Lingkup
Platform web hadiah ulang tahun digital kolaboratif: host membuat halaman, contributor mengirim hadiah (surat, lagu, foto), recipient membuka dan membalas hadiah, host mengelola halaman. Tanpa akun/login.

### 1.3 Definisi & Singkatan
| Istilah | Arti |
|---|---|
| Host | Pembuat halaman ulang tahun |
| Contributor | Pengirim hadiah |
| Recipient | Penerima hadiah (orang berulang tahun) |
| Public link | Link halaman untuk recipient |
| Contribution link | Link untuk contributor |
| Management link | Link rahasia untuk host |
| Gift | Hadiah digital (letter/music/photo) |
| RLS | Row Level Security (Supabase) |

### 1.4 Referensi
- PRD Little Memories v1.0
- Inspirasi konsep: https://unsaidletters.fyi/

## 2. Deskripsi Umum

### 2.1 Perspektif Produk
Aplikasi web full-stack (Next.js App Router + Supabase) yang diakses via browser mobile/desktop. Tidak ada aplikasi native.

### 2.2 Fungsi Utama
1. Pembuatan halaman ulang tahun + generate 3 link.
2. Pengiriman hadiah kolaboratif (surat, lagu, foto).
3. Halaman recipient + detail hadiah.
4. Balasan per hadiah.
5. Dashboard manajemen host.
6. Akses berbasis token tanpa akun.

### 2.3 Karakteristik Pengguna
Host, contributor, recipient — semuanya pengguna umum non-teknis, mayoritas mobile.

### 2.4 Batasan
- Tanpa sistem akun/login/registrasi.
- Satu host satu halaman.
- Stack: Next.js App Router, TypeScript, Tailwind, Supabase, Motion, Lucide, Vercel.

### 2.5 Asumsi & Dependensi
- Embed Spotify/YouTube tersedia.
- Supabase Storage untuk foto.
- `[PERLU VALIDASI]` target performa & adopsi.

## 3. Kebutuhan Fungsional

> ID mengacu pada PRD bagian G. Setiap requirement wajib dapat diuji.

### 3.1 Landing Page
| ID | Requirement | Input | Proses | Output | Kriteria Uji |
|---|---|---|---|---|---|
| SRS-LP-01 | Tampilkan hero, value proposition, CTA | — | Render halaman `/` | Hero + CTA | Elemen tampil, responsif |
| SRS-LP-02 | CTA menuju pembuatan halaman | Klik CTA | Navigasi | Halaman `/create` | Navigasi berhasil |
| SRS-LP-03 | Section cara kerja 3 peran | — | Render | Section | Tampil |

### 3.2 Birthday Page Creation
| ID | Requirement | Input | Proses | Output | Kriteria Uji |
|---|---|---|---|---|---|
| SRS-CR-01 | Form buat halaman | recipientName, birthdayDate, openingMessage | Validasi + simpan | Halaman dibuat | Field wajib tervalidasi; data tersimpan |
| SRS-CR-02 | Generate 3 link | — | Buat token unik + hash | public/contribution/management link | 3 link unik; management hanya ke host |
| SRS-CR-03 | Batas 1 halaman per host | — | Cek kepemilikan | Tolak pembuatan kedua | Pembuatan kedua ditolak |
| SRS-CR-04 | Tampilkan management link | — | Render | Link + saran simpan | Link dapat dibuka kembali |

### 3.3 Contribution System
| ID | Requirement | Input | Proses | Output | Kriteria Uji |
|---|---|---|---|---|---|
| SRS-CN-01 | Buka contribution link | token | Validasi token | Form kontribusi | Token invalid → 404 |
| SRS-CN-02 | Pilih jenis hadiah | type | Render form sesuai jenis | Form | 3 jenis tersedia |
| SRS-CN-03 | Kirim hadiah | data hadiah | Validasi + simpan | Hadiah langsung terlihat | Hadiah muncul di halaman |
| SRS-CN-04 | Multi hadiah | — | Izinkan >1 | Hadiah bertambah | Tidak ada batas 1 |
| SRS-CN-05 | Tolak saat ditutup | — | Cek status halaman | Pesan ditutup | Submit ditolak |

### 3.4 Letter System
| ID | Requirement | Input | Proses | Output | Kriteria Uji |
|---|---|---|---|---|---|
| SRS-LT-01 | Tulis surat | title, content | Validasi + simpan | Surat tersimpan | Isi wajib; batas panjang |
| SRS-LT-02 | Nama pengirim | senderName | Validasi + simpan | Nama tampil | Nama wajib |

### 3.5 Music Integration
| ID | Requirement | Input | Proses | Output | Kriteria Uji |
|---|---|---|---|---|---|
| SRS-MU-01 | Kirim link lagu | musicUrl | Validasi domain | Link tersimpan | Domain didukung |
| SRS-MU-02 | Preview lagu | — | Embed/fallback | Lagu dapat diputar/dibuka | Embed atau link fallback |

### 3.6 Photo Upload & Gallery
| ID | Requirement | Input | Proses | Output | Kriteria Uji |
|---|---|---|---|---|---|
| SRS-PH-01 | Upload foto | file | Validasi tipe/ukuran + simpan | Foto tersimpan | File invalid ditolak |
| SRS-PH-02 | Caption | caption | Simpan | Caption tampil | Tersimpan |
| SRS-PH-03 | Galeri | — | Render | Galeri responsif | Tampil rapi di mobile |

### 3.7 Recipient Birthday Page
| ID | Requirement | Input | Proses | Output | Kriteria Uji |
|---|---|---|---|---|---|
| SRS-RP-01 | Tampilkan halaman | slug | Ambil data | Halaman tampil | Data & hadiah tampil |
| SRS-RP-02 | Daftar hadiah | — | Filter visible | Daftar hadiah | Hidden tidak tampil |
| SRS-RP-03 | Empty state | — | Render | Pesan kosong | Tampil saat 0 hadiah |

### 3.8 Gift Detail Page
| ID | Requirement | Input | Proses | Output | Kriteria Uji |
|---|---|---|---|---|---|
| SRS-GD-01 | Buka hadiah | giftId | Ambil detail | Detail tampil | Konten sesuai jenis |
| SRS-GD-02 | Tampilkan konten | — | Render per jenis | Surat/foto/lagu | Semua jenis didukung |

### 3.9 Reply System
| ID | Requirement | Input | Proses | Output | Kriteria Uji |
|---|---|---|---|---|---|
| SRS-RY-01 | Balas hadiah | content | Validasi + simpan | Balasan tersimpan | Terhubung 1 hadiah |
| SRS-RY-02 | Lihat balasan | — | Render | Balasan tampil | Terlihat |

### 3.10 Host Management Dashboard
| ID | Requirement | Input | Proses | Output | Kriteria Uji |
|---|---|---|---|---|---|
| SRS-MG-01 | Akses dashboard | management token | Validasi token | Dashboard | Hanya via token valid |
| SRS-MG-02 | Lihat hadiah | — | Ambil daftar | Daftar hadiah | Semua hadiah terlihat |
| SRS-MG-03 | Sembunyikan hadiah | giftId | Update visibility | Hadiah hidden | Tidak tampil di publik |
| SRS-MG-04 | Hapus hadiah | giftId | Konfirmasi + hapus | Hadiah terhapus | Konfirmasi wajib |
| SRS-MG-05 | Buka/tutup kontribusi | status | Update status | Status berubah | Contributor ditolak saat ditutup |

### 3.11 Page Access & Security
| ID | Requirement | Input | Proses | Output | Kriteria Uji |
|---|---|---|---|---|---|
| SRS-SC-01 | Public link tanpa auth | slug | Validasi | Halaman | Tanpa login |
| SRS-SC-02 | Contribution link tanpa auth | token | Validasi | Form | Tanpa login |
| SRS-SC-03 | Management link rahasia | token | Validasi hash | Dashboard | Token invalid → 404 |
| SRS-SC-04 | Token hashing | — | Hash saat simpan | Token aman | Tidak plaintext |

## 4. Kebutuhan Non-Fungsional

| ID | Kategori | Requirement | Target | Verifikasi |
|---|---|---|---|---|
| SRS-NF-01 | Performance | Muat halaman awal mobile | < 3 dtk (4G) `[PERLU VALIDASI]` | Lighthouse |
| SRS-NF-02 | Performance | Respons API | < 500 ms p95 `[PERLU VALIDASI]` | Monitoring |
| SRS-NF-03 | Security | Entropi token management | ≥ 128 bit | Review kode |
| SRS-NF-04 | Security | Validasi upload | Tipe & ukuran dibatasi | Uji upload |
| SRS-NF-05 | Security | Rate limiting | Batas per IP/waktu `[PERLU VALIDASI]` | Uji beban |
| SRS-NF-06 | Privacy | Minimalisasi data | Hanya data perlu | Review |
| SRS-NF-07 | Privacy | Hapus data oleh host | Hapus hadiah/halaman | Uji |
| SRS-NF-08 | Availability | Uptime | 99% `[PERLU VALIDASI]` | Monitoring |
| SRS-NF-09 | Scalability | Horizontal scaling | Vercel/Supabase | Arsitektur |
| SRS-NF-10 | Accessibility | Kontras & keyboard | WCAG 2.1 AA `[PERLU VALIDASI]` | Audit a11y |
| SRS-NF-11 | Responsive | Mobile-first | Semua halaman | Uji perangkat |
| SRS-NF-12 | Maintainability | TypeScript, modular | Lint & type check bersih | CI |
| SRS-NF-13 | Data Integrity | FK & constraint | Aktif | Review DB |

## 5. Antarmuka Eksternal

### 5.1 Antarmuka Pengguna
Web responsif mobile-first, Blue Aesthetic Design System (lihat UI/UX Design Specification).

### 5.2 Antarmuka Perangkat Lunak
- Supabase PostgreSQL (data), Supabase Storage (foto).
- Embed Spotify/YouTube.

### 5.3 Antarmuka Komunikasi
HTTPS; API route handlers Next.js.

## 6. Matriks Traceability (PRD → SRS)

| PRD FR | SRS |
|---|---|
| FR-LP-01..03 | SRS-LP-01..03 |
| FR-CR-01..04 | SRS-CR-01..04 |
| FR-CN-01..05 | SRS-CN-01..05 |
| FR-LT-01..02 | SRS-LT-01..02 |
| FR-MU-01..02 | SRS-MU-01..02 |
| FR-PH-01..03 | SRS-PH-01..03 |
| FR-RP-01..03 | SRS-RP-01..03 |
| FR-GD-01..02 | SRS-GD-01..02 |
| FR-RY-01..02 | SRS-RY-01..02 |
| FR-MG-01..05 | SRS-MG-01..05 |
| FR-SC-01..04 | SRS-SC-01..04 |

## 7. Kriteria Penerimaan Sistem

1. Alur host → contributor → recipient berjalan end-to-end.
2. Management link tidak dapat diakses tanpa token valid.
3. Hadiah tersembunyi tidak tampil di halaman publik.
4. Kontribusi ditutup menolak hadiah baru.
5. Semua NFR Must Have terverifikasi.
