# Palet 70-20-10

Sumber: screenshot referensi dari user. Hex dibaca dari screenshot, jadi cek ulang di color picker kalau terasa meleset.
Struktur tiap palet: **70% dominan**, **20% sekunder**, **10% aksen**.

Kolom kontras dihitung WCAG 2.x. Teks `putih` = #FFFFFF, `hitam` = #111111. Angka di bawah 4.5 hanya aman untuk teks besar/tebal (>=24px, atau >=18.66px tebal).

| ID | Konteks | 70% dominan | 20% sekunder | 10% aksen |
|---|---|---|---|---|
| ceri | Dessert / cafe hangat, feminin, premium | Maroon `#5A1120` | Baby Pink `#F6C9D3` | Butter Yellow `#F5DF7A` |
| saku | Kulit / fashion, hangat, klasik | Krim `#FFF4E2` | Beige `#E2C29A` | Merah `#E8101E` |
| langit | Villa / travel malam, mewah, tenang | Dark Purple `#3A0D5C` | Dusty Purple `#C49BD6` | Tosca `#00F0DC` |
| gema | Festival / event, energik, anak muda | Biru Muda `#4DBEFF` | Biru Donker `#001F59` | Electric Yellow `#FFF800` |
| serve | Olahraga / komunitas, kuat, sporty | Court Blue `#1C3F8F` | Putih `#FFFFFF` | Bright Yellow `#DCF23C` |
| malam | Streetwear / brutal, gelap, berani | Hitam `#0E0E10` | Putih `#ECE6DA` | Vibrant Orange `#FF5B1A` |
| teduh | Kopi / lifestyle, hangat, natural | Krim `#EFE4D2` | Espresso Brown `#2B1B13` | Hijau Pandan `#2F9B45` |
| kelana | Travel / transaksi, jelas, terpercaya | Biru Langit `#2C99D6` | Putih `#F8FAFC` | Merah Scarlet `#EB2E33` |
| benteng | Keamanan / SaaS, profesional, modern | Deep Blue `#092D8C` | White `#FFFFFF` | Pink `#FB8FCA` |
| framo | Tools kreator / AI, gelap, teknis | Midnight Black `#05060B` | Electric Blue `#0294DA` | Orange `#FB6F4D` |
| sehatin | Kesehatan / layanan, ramah, bersih | Sky Blue `#028EC5` | White `#FFFFFF` | Hot Pink `#D63694` |

## Kontras per palet

| ID | Teks terbaik di atas dominan | Teks terbaik di atas sekunder | Label terbaik di atas aksen | Sekunder vs dominan | Aksen vs dominan |
|---|---|---|---|---|---|
| ceri | putih (13.7:1) | hitam (12.8:1) | hitam (14.1:1) | 9.3:1 | 10.2:1 |
| saku | hitam (17.3:1) | hitam (11.2:1) | putih (4.6:1) | 1.6:1 | 4.3:1 |
| langit | putih (15.1:1) | hitam (8.1:1) | hitam (13.0:1) | 6.5:1 | 10.4:1 |
| gema | hitam (9.1:1) | putih (15.7:1) | hitam (16.8:1) | 7.6:1 | 1.8:1 |
| serve | putih (9.7:1) | hitam (18.9:1) | hitam (15.1:1) | 9.7:1 | 7.8:1 |
| malam | putih (19.3:1) | hitam (15.2:1) | hitam (6.1:1) | 15.5:1 | 6.2:1 |
| teduh | hitam (15.0:1) | putih (16.5:1) | hitam (5.3:1) | 13.2:1 | 2.8:1 |
| kelana | hitam (6.0:1) | hitam (18.0:1) | hitam (4.5:1) | 3.0:1 | 1.3:1 |
| benteng | putih (11.9:1) | hitam (18.9:1) | hitam (8.9:1) | 11.9:1 | 5.6:1 |
| framo | putih (20.2:1) | hitam (5.6:1) | hitam (6.7:1) | 6.0:1 | 7.2:1 |
| sehatin | hitam (5.1:1) | hitam (18.9:1) | putih (4.4:1) | 3.7:1 | 1.2:1 |

## Catatan penting dari angka di atas

- **gema, kelana, sehatin, teduh**: aksen punya kontras rendah terhadap dominan (< 3:1). Aksen di situ dipakai sebagai blok/tombol berisi, bukan sebagai teks atau garis tipis di atas dominan.
- **saku**: sekunder (beige) vs dominan (krim) cuma 1.6:1, jadi dipakai sebagai area dekoratif besar saja, bukan untuk memisahkan teks.
- **kelana, sehatin**: teks putih di atas biru langit sekitar 3-4:1. Hanya untuk judul besar/tebal; teks isi pakai hitam atau naikkan kegelapan biru.
- **sehatin** label putih di atas hot pink 4.4:1 (tipis di bawah 4.5), pakai tebal 600+ dan ukuran >= 16px, atau gelapkan pink sedikit.

## Rekomendasi cepat untuk web akademik

- **serve** (Court Blue + Putih + Bright Yellow): kuat, kontras bagus, cocok untuk portal kampus yang tegas.
- **benteng** (Deep Blue + White + Pink): profesional, mudah dibaca, aksen pink membuat CTA menonjol.
- **sehatin** (Sky Blue + White + Hot Pink): ramah dan bersih, tapi perhatikan kontras teks putih.
- **teduh** (Krim + Espresso + Hijau Pandan): hangat dan tenang untuk perpustakaan atau konten membaca.

## Cara menurunkan palet sendiri

1. Pilih 2 warna utama: satu gelap/pekat (dominan atau teks), satu terang/netral (permukaan).
2. Pilih aksen di sisi lain roda warna atau berkarakter jauh berbeda (biru -> kuning/oranye/pink, krim+cokelat -> hijau, hitam+krim -> oranye).
3. Terapkan 70/20/10 dan jalankan cek kontras sebelum dipakai.
4. Simpan sebagai token CSS:

```css
:root {
  --color-dominant: #...;   /* 70% */
  --color-secondary: #...;  /* 20% */
  --color-accent: #...;     /* 10% */
  --color-ink: #111111;     /* teks */
  --color-paper: #FFFFFF;   /* permukaan */
}
```
