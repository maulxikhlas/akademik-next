# Gaya UI (pilih 1 utama sesuai konteks)

## Tabel cepat: konteks -> gaya

| Konteks / tema | Gaya utama | Catatan |
|---|---|---|
| Portal akademik, dashboard, tools produktivitas | **Material You** | Paling aman: terbaca, konsisten, mudah dibuat responsif |
| Event kampus, kompetisi, galeri karya, poster digital | **Bauhaus** | Geometris, tegas, hemat elemen |
| Produk AI/SaaS/teknologi, landing modern | **Aurora Gradient** | Dipakai halus; jangan jadi gradient ungu default |
| Layanan modern kelas atas, kesehatan, fintech, aplikasi gaya iOS | **Liquid Glass** | Hati-hati kontras teks di atas kaca |
| Edukasi ramah, anak, catatan, komunitas kreatif | **Hand Drawn** | Hangat dan personal |
| Fashion, musik, merchandise anak muda | **Y2K Chrome** | Ekspresif; cocok untuk satu halaman branding |
| Game, komunitas developer, retro-tech | **Pixel Art** | Pakai font pixel hanya di heading/label |
| Musik, nostalgia, estetika retro-digital | **Vaporwave** | Butuh kontrol warna ketat agar tetap terbaca |
| Komik, anime, hiburan, storytelling visual | **Manga** | Hitam-putih + satu aksen, panel dan garis tegas |

Aturan: satu gaya utama per website. Sentuhan gaya kedua maksimal di satu komponen.

## 1. Liquid Glass
- Ciri: permukaan kaca tembus pandang, blur latar, highlight tipis di tepi, sudut sangat bulat, kedalaman berlapis.
- Implementasi: `backdrop-filter: blur(...) saturate(...)`, latar `rgb(255 255 255 / .12-.25)`, border 1px putih transparan, bayangan lembut.
- Tombol: pil/kapsul kaca dengan highlight atas; aksen dipakai sebagai tinta/isi tombol utama, bukan kaca.
- Risiko: kontras teks di atas gambar bergerak. Wajib scrim atau teks tebal. Performa blur di perangkat lemah; batasi jumlah lapisan.

## 2. Material You
- Ciri: warna dinamis dari satu warna benih, container berwarna lembut, sudut besar (16-28px), hierarki tegas, state layer.
- Implementasi: token peran (primary, on-primary, surface, surface-container, outline), elevasi lewat tint warna, bukan bayangan tebal.
- Tombol: filled (primer), tonal (sekunder), outlined, text; bentuk pil atau sudut 12-20px; ripple halus saat ditekan.
- Cocok untuk: dashboard, form panjang, tabel. Aksen tetap 10%.

## 3. Hand Drawn
- Ciri: garis tidak sempurna, outline tebal, bayangan bergeser tanpa blur, coretan, stiker, tekstur kertas.
- Implementasi: border 2-3px warna ink, `border-radius` tidak simetris (misal `255px 15px 225px 15px / 15px 225px 15px 255px`), font tulisan tangan hanya untuk judul atau label kecil.
- Tombol: outline tebal + bayangan solid offset (4px 4px 0 ink); saat ditekan bayangan hilang dan tombol bergeser.
- Risiko: font tulisan tangan untuk isi panjang sulit dibaca.

## 4. Y2K Chrome
- Ciri: efek krom/metalik, gradient tajam, bintang dan bentuk 3D, tipografi futuristik, warna perak + satu neon.
- Implementasi: gradient linear banyak stop untuk efek logam, inner highlight, outline tipis, ornamen sparkle sebagai SVG.
- Tombol: gelembung glossy atau pil krom dengan highlight diagonal.
- Risiko: mudah norak. Batasi krom ke 1-2 elemen kunci; teks isi tetap polos.

## 5. Bauhaus
- Ciri: bentuk dasar (lingkaran, persegi, segitiga), warna primer pekat, grid kuat, tipografi sans geometris, asimetri seimbang.
- Implementasi: blok warna datar, garis tebal, tanpa bayangan lembut, tanpa gradient.
- Tombol: persegi atau lingkaran solid, label kapital tebal, hover = tukar warna blok.
- Cocok: event, portofolio, informasi tegas. Mudah dibuat konsisten dan ringan.

## 6. Pixel Art
- Ciri: piksel tajam, palet terbatas, bingkai bergerigi, ikon 8/16-bit.
- Implementasi: `image-rendering: pixelated`, border bertingkat (box-shadow berlapis), font pixel untuk judul saja, isi pakai font normal.
- Tombol: blok bersudut tegas dengan bayangan bawah bertingkat; saat ditekan turun 2-4px.
- Risiko: font pixel untuk isi panjang melelahkan mata.

## 7. Aurora Gradient
- Ciri: blob gradient lembut, blur besar, warna-warna menyatu di latar gelap atau terang, kartu bersih di atasnya.
- Implementasi: beberapa elemen radial-gradient yang di-blur dan bergerak pelan, konten tetap di atas panel solid atau kaca tipis.
- Tombol: solid aksen kontras tinggi di atas latar aurora; sekunder outline putih.
- Risiko: jadi gradient ungu generik. Gunakan hanya warna dari palet terpilih. Hentikan animasi saat `prefers-reduced-motion`.

## 8. Vaporwave
- Ciri: pink-ungu-cyan neon, grid perspektif, matahari/patung klasik, font retro, nuansa 80-90an.
- Implementasi: latar gradient senja, grid garis ber-perspektif (CSS transform), glow tipis pada judul.
- Tombol: neon outline atau pil gradient dengan glow tipis.
- Risiko: kontras dan kenyamanan baca. Pastikan teks isi berlatar solid gelap.

## 9. Manga
- Ciri: hitam-putih tegas, screentone (titik/garis), panel, garis kecepatan, balon teks, satu warna aksen.
- Implementasi: border hitam tebal, panel tidak simetris, pola titik dengan `radial-gradient`, tipografi komik untuk efek suara.
- Tombol: panel/balon hitam tebal; hover = garis kecepatan atau geser sedikit.
- Risiko: halaman terlalu ramai; sisakan ruang putih.
