# Test Plan — Little Memories

| Field | Value |
|---|---|
| Document Version | 1.0 |
| Referensi | [PRD.md](./PRD.md), [SRS.md](./SRS.md), [TDD.md](./TDD.md) |
| Bahasa | Indonesia |

## 1. Tujuan & Ruang Lingkup
Memastikan seluruh requirement fungsional & non-fungsional teruji, termasuk business rules, keamanan token, dan alur end-to-end host → contributor → recipient → manage.

## 2. Strategi Pengujian

| Level | Cakupan | Alat (rekomendasi) |
|---|---|---|
| Unit | Utility token, validasi, helper | Vitest |
| Integration | Route handlers + DB (Supabase test) | Vitest + Supabase local |
| E2E | Alur pengguna utama | Playwright |
| Manual/Exploratory | UI, responsif, aksesibilitas | Browser + Lighthouse |
| Security | Token, upload, XSS, rate limit | Manual + skrip |

## 3. Test Cases Fungsional

### 3.1 Pembuatan Halaman
| ID | Skenario | Langkah | Ekspektasi | Requirement |
|---|---|---|---|---|
| TC-CR-01 | Buat halaman valid | Isi form → submit | Halaman dibuat; 3 link tampil | SRS-CR-01, SRS-CR-02 |
| TC-CR-02 | Field wajib kosong | Submit kosong | Error validasi inline | SRS-CR-01 |
| TC-CR-03 | Buat halaman kedua | Buat lagi | Ditolak (409) | SRS-CR-03 |
| TC-CR-04 | Management link hanya sekali | Buat halaman | Management token tampil sekali | SRS-CR-04 |

### 3.2 Kontribusi
| ID | Skenario | Langkah | Ekspektasi | Requirement |
|---|---|---|---|---|
| TC-CN-01 | Buka contribution link valid | Buka `/c/[token]` | Form tampil | SRS-CN-01 |
| TC-CN-02 | Token invalid | Buka token acak | 404 | SRS-CN-01 |
| TC-CN-03 | Kirim surat | Isi surat → submit | Hadiah langsung terlihat | SRS-CN-03, SRS-LT-01 |
| TC-CN-04 | Kirim lagu valid | URL Spotify/YouTube | Tersimpan | SRS-MU-01 |
| TC-CN-05 | Kirim lagu invalid | URL domain lain | Error validasi | SRS-MU-01 |
| TC-CN-06 | Upload foto valid | Upload image | Tersimpan | SRS-PH-01 |
| TC-CN-07 | Upload file invalid | Upload non-image/oversize | Ditolak | SRS-PH-01 |
| TC-CN-08 | Multi hadiah | Kirim 2 hadiah | Keduanya tersimpan | SRS-CN-04 |
| TC-CN-09 | Kontribusi ditutup | Host tutup → contributor submit | Ditolak | SRS-CN-05 |

### 3.3 Recipient
| ID | Skenario | Langkah | Ekspektasi | Requirement |
|---|---|---|---|---|
| TC-RP-01 | Buka public link | Buka `/p/[slug]` | Halaman + hadiah tampil | SRS-RP-01 |
| TC-RP-02 | Hadiah hidden | Host sembunyikan → buka publik | Hadiah tidak tampil | SRS-RP-02 |
| TC-RP-03 | Empty state | Halaman tanpa hadiah | Pesan kosong tampil | SRS-RP-03 |
| TC-GD-01 | Buka detail hadiah | Klik hadiah | Konten sesuai jenis | SRS-GD-01, SRS-GD-02 |
| TC-RY-01 | Balas hadiah | Isi balasan → submit | Balasan tersimpan | SRS-RY-01 |
| TC-RY-02 | Balasan kosong | Submit kosong | Error validasi | SRS-RY-01 |

### 3.4 Management
| ID | Skenario | Langkah | Ekspektasi | Requirement |
|---|---|---|---|---|
| TC-MG-01 | Akses dashboard valid | Buka `/manage/[token]` | Dashboard tampil | SRS-MG-01 |
| TC-MG-02 | Token management invalid | Buka token acak | 404 | SRS-MG-01 |
| TC-MG-03 | Sembunyikan hadiah | Klik sembunyikan | Hadiah hidden | SRS-MG-03 |
| TC-MG-04 | Hapus hadiah | Klik hapus → konfirmasi | Hadiah + relasi terhapus | SRS-MG-04 |
| TC-MG-05 | Buka/tutup kontribusi | Toggle status | Status berubah | SRS-MG-05 |

## 4. Test Cases Non-Fungsional

| ID | Kategori | Skenario | Ekspektasi | Requirement |
|---|---|---|---|---|
| TC-NF-01 | Performance | Lighthouse mobile landing | Skor & waktu muat sesuai target `[PERLU VALIDASI]` | SRS-NF-01 |
| TC-NF-02 | Performance | Latensi API | p95 < 500 ms `[PERLU VALIDASI]` | SRS-NF-02 |
| TC-NF-03 | Security | Token management tidak dapat ditebak | Entropi ≥128 bit | SRS-NF-03 |
| TC-NF-04 | Security | Token tidak tersimpan plaintext | Cek DB | SRS-SC-04 |
| TC-NF-05 | Security | Rate limiting | Request berlebih dibatasi | SRS-NF-05 |
| TC-NF-06 | Security | XSS pada konten | Script tidak tereksekusi | SRS-NF-04 |
| TC-NF-07 | Privacy | Hapus hadiah menghapus foto | Storage bersih | SRS-NF-07 |
| TC-NF-08 | Accessibility | Navigasi keyboard & kontras | Lulus audit dasar | SRS-NF-10 |
| TC-NF-09 | Responsive | Uji mobile/tablet/desktop | Layout sesuai | SRS-NF-11 |
| TC-NF-10 | Data Integrity | Hapus halaman cascade | Semua relasi terhapus | SRS-NF-13 |

## 5. E2E Scenarios

1. **Happy path:** Host buat halaman → contributor kirim surat, lagu, foto → recipient buka & balas → host lihat di dashboard.
2. **Kontrol host:** Host sembunyikan hadiah → tidak tampil publik; host tutup kontribusi → contributor ditolak.
3. **Keamanan:** Akses management link tanpa token valid → 404; hadiah hidden tidak muncul di API publik.

## 6. Kriteria Keluar (Exit Criteria)
- Semua test case Must Have lulus.
- Tidak ada bug kritis/tinggi terbuka.
- NFR target terverifikasi atau ditandai `[PERLU VALIDASI]` dengan rencana.
- Smoke test production lulus setelah deploy.
