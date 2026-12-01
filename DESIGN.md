# DESIGN.md — AkademikNext (AdminLTE v3)

Dokumen ini menjadi acuan tunggal desain antarmuka **AkademikNext** (Next.js 16 App Router + AdminLTE v3 / Bootstrap 4).

## 1. Arah Gaya & Prinsip
- **Gaya Utama**: **Material You bersih** yang dipadukan dengan struktur **AdminLTE v3** — permukaan datar, batas tipis (`1px solid #E2E8F0`), elevasi halus lewat tint warna alih-alih bayangan berat, kepadatan informasi tinggi untuk tabel & form akademik.
- **Motion**: Minimal (`150ms ease` untuk hover/focus/menu), tanpa smooth scroll global, menghormati `@media (prefers-reduced-motion: reduce)`.
- **Atribut AdminLTE yang Dilindungi**: Tidak mengubah `data-widget`, `data-toggle`, `data-target`, `pushmenu`, `treeview`, atau struktur plugin jQuery AdminLTE.

---

## 2. Token Warna (Komposisi 70 / 20 / 10)

| Peran | Proporsi | Nama & Hex | Penggunaan | Kontras |
|---|---:|---|---|---|
| **Dominan (Permukaan)** | **±70%** | Putih `#FFFFFF` (kartu, tabel, header atas) & Abu Sangat Muda `#F4F6F9` (latar `.content-wrapper`) | Area konten, kartu, modal, form, baris tabel | Teks `#111827` di atas `#FFFFFF` = **17.7:1** |
| **Sekunder (Merek)** | **±20%** | **Court Blue** `#1C3F8F` (hover `#163273`, tint lembut `#EEF2FA`) | Sidebar kiri, judul bagian, tombol primer standar, header kartu aksen, border fokus | Teks `#FFFFFF` di atas `#1C3F8F` = **9.7:1** |
| **Aksen (Sorotan)** | **±10%** | **Bright Yellow** `#DCF23C` (hover `#CFE628`) | Penanda menu sidebar aktif, tombol aksi utama/CTA sorotan, badge "Baru"/sorotan | Teks `#111111` di atas `#DCF23C` = **±15.1:1** (wajib label gelap; **dilarang** kuning sebagai teks di atas putih) |
| **Netral (Teks & Garis)** | — | Tinta `#111827`, Teks Sekunder `#4B5563`, Garis `#E2E8F0` | Teks isi, label form, border kartu & tabel | `#4B5563` di atas `#FFFFFF` = **7.5:1** |

### Warna Status (Tetap Jelas di Tabel & Notifikasi)
- **Success**: `#15803D` / `#DCFCE7` (teks `#14532D`)
- **Warning**: `#B45309` / `#FEF3C7` (teks `#78350F`)
- **Danger**: `#B91C1C` / `#FEE2E2` (teks `#7F1D1D`)
- **Info**: `#0369A1` / `#E0F2FE` (teks `#0C4A6E`)

---

## 3. Tipografi & Radius
- **Heading**: `Plus Jakarta Sans` (`next/font/google`, `--font-heading`), bobot `600`–`700`, warna `#1C3F8F` atau `#111827`.
- **Isi / Tabel / Form**: `Source Sans 3` (`next/font/google`, `--font-source-sans`), bobot `400`–`600`, ukuran dasar `14px`–`15px`, `tabular-nums` pada angka NIM, SKS, IPK, dan nilai.
- **Radius**:
  - Kartu (`.card`, `.info-box`, `.small-box`): `12px`
  - Tombol & Input (`.btn`, `.form-control`): `8px`
  - Badge status (`.badge`): `6px` atau pil `999px`

---

## 4. Model Tombol & State Wajib

Satu tampilan maksimal memiliki **satu tombol aksi utama/aksen** yang paling menonjol.

| Jenis | Kelas / Token | Tampilan | Penggunaan |
|---|---|---|---|
| **Aksen (CTA Utama)** | `.btn-accent` | Latar `#DCF23C`, teks `#111111`, font `600`, border `1px solid #C5DB26` | Aksi utama halaman (misal: *Simpan Data*, *Masuk ke Sistem*, *Tambah User*) |
| **Primer (Merek)** | `.btn-primary` | Latar `#1C3F8F`, teks `#FFFFFF`, border `1px solid #1C3F8F` | Aksi primer standar & navigasi utama |
| **Sekunder** | `.btn-secondary` / `.btn-outline-primary` | Latar `#FFFFFF` atau tint `#EEF2FA`, teks `#1C3F8F`, border `1px solid #1C3F8F` | Aksi pendukung (*Edit*, *Batal*, *Kembali*) |
| **Destruktif** | `.btn-danger` | Latar `#B91C1C`, teks `#FFFFFF` | *Hapus* / *Logout* (wajib konfirmasi untuk hapus permanen) |

### State Wajib Semua Tombol
- **Default**: tinggi minimum `40px` (`44px` untuk CTA utama/mobile, `34px`–`36px` khusus `.btn-sm` di baris tabel padat), padding horizontal `16px`–`20px`.
- **Hover**: sedikit gelap (`#163273` untuk primer, `#CFE628` untuk aksen) + `transform: translateY(-1px)`.
- **Active**: `transform: translateY(0)`.
- **Focus-visible**: `outline: 3px solid #1C3F8F; outline-offset: 2px;` (atau `#111111` di atas kuning). Tidak boleh dihapus.
- **Disabled**: `opacity: 0.55; cursor: not-allowed; transform: none;`.
- **Loading**: tampilkan ikon spinner + teks tetap (mis. *"Menyimpan..."*), tombol dinonaktifkan agar tidak terklik ganda.

---

## 5. Aturan Layout, Tabel & Form
- **Header Atas (`.main-header`)**: Putih bersih `#FFFFFF`, tipis (`min-height: 56px`), garis bawah `1px solid #E2E8F0`, teks & ikon `#1C3F8F` / `#111827`. Tombol toggle sidebar (`data-widget="pushmenu"`) selalu terlihat agar mobile `390px`–`768px` berfungsi.
- **Sidebar Kiri (`.main-sidebar`)**: Latar penuh **Court Blue** `#1C3F8F`, teks menu `#E2E8F0`. Item aktif memakai latar **Bright Yellow** `#DCF23C` dengan teks & ikon `#111111` (font `600`).
- **Kartu & Info Box**: Latar `#FFFFFF`, border `1px solid #E2E8F0`, tanpa header warna-warni penuh; cukup garis aksen tipis di atas (`border-top: 3px solid #1C3F8F`) atau ikon berlatar `#EEF2FA` (atau `#DCF23C` untuk 1 sorotan utama).
- **Tabel Data**: Header tabel `#F8FAFC` dengan teks `#1C3F8F` kapital kecil (`12px`, `font-weight: 600`), zebra striping halus `#FAFBFC`, hover baris `#EEF2FA`, selalu dibungkus `.table-responsive` agar tidak memicu scroll horizontal halaman.
- **Form**: Label jelas di atas input (`#111827`, `font-weight: 600`), input tinggi `42px` dengan border `#CBD5E1`, fokus border `#1C3F8F` + ring `rgba(28, 63, 143, 0.2)`.

---

## 6. Daftar Larangan (Anti-Generik)
1. **Dilarang** memakai gradient ungu-biru generik atau shadow tebal berlebihan.
2. **Dilarang** memakai warna kuning `#DCF23C` sebagai warna teks di atas latar putih/abu muda (kontras gagal).
3. **Dilarang** memakai warna status (`bg-info`, `bg-success`, `bg-warning`, `bg-danger`) untuk memenuhi seluruh kartu statistik di Home/Dashboard (merusak rasio 70/20/10).
4. **Dilarang** memakai emoji sebagai ikon — gunakan Font Awesome secara konsisten.
5. **Dilarang** membuat semua tombol tampak seragam; bedakan jelas CTA aksen, primer, sekunder, dan destruktif.
6. **Dilarang** mengubah atau menghapus atribut plugin AdminLTE (`data-widget`, `data-toggle`, `data-target`, `pushmenu`, `treeview`).
