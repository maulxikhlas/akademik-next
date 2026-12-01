# Model tombol

## Struktur umum (berlaku untuk semua gaya)

| Jenis | Fungsi | Tampilan |
|---|---|---|
| Primer | 1 aksi utama per tampilan | Isi warna aksen (10%), label kontras |
| Sekunder | Aksi pendukung | Outline atau tonal dari warna sekunder (20%) |
| Tersier | Aksi ringan, navigasi | Teks + garis bawah atau ikon |
| Destruktif | Hapus/batal permanen | Merah/kontras khusus, dengan konfirmasi |

- Satu tampilan = maksimal **satu tombol primer** yang terlihat.
- Label berupa kata kerja spesifik: "Simpan nilai", "Pesan sekarang", bukan "OK"/"Submit".
- Tinggi minimum **44px** (target sentuh), padding horizontal 16-24px.
- Ukuran: sm 36px (tabel/padat, hanya desktop), md 44px, lg 52-56px (CTA hero).

## State wajib
`default`, `hover` (naik 1-2px atau gelapkan 8%), `active` (turun/kecilkan sedikit),
`focus-visible` (ring 2-3px, kontras tinggi, jangan dihapus), `disabled`
(opasitas turun + `cursor: not-allowed` + `aria-disabled`), `loading`
(spinner + teks tetap, tombol tidak bisa diklik ulang).

## Bentuk per gaya

| Gaya | Radius | Isi | Bayangan / efek | Hover | Active |
|---|---|---|---|---|---|
| Liquid Glass | pil (999px) | kaca tipis; primer berisi aksen | highlight atas + blur | cahaya naik | tenggelam sedikit |
| Material You | 12-20px atau pil | filled / tonal / outlined | tint, bukan bayangan keras | state layer 8% | state layer 12% |
| Hand Drawn | tidak simetris | warna datar + outline tebal | bayangan solid offset | geser -1px | bayangan hilang, geser +3px |
| Y2K Chrome | pil / gelembung | gradient logam | highlight diagonal | kilau bergerak | cekung |
| Bauhaus | 0 atau lingkaran | blok warna datar | tanpa bayangan | tukar warna blok | geser 2px |
| Pixel Art | 0 (sudut tegas) | blok datar | bayangan bawah bertingkat | naik 2px | turun 2-4px |
| Aurora Gradient | 12-999px | solid aksen kontras | glow halus | naik + glow | turun |
| Vaporwave | pil / persegi | outline neon atau gradient | glow tipis | glow menguat | redup |
| Manga | persegi / balon | hitam-putih + aksen | border hitam tebal | garis kecepatan | miring sedikit |

## Contoh token (CSS)

```css
.btn {
  min-height: 44px; padding: 0 20px;
  font: 600 1rem/1 var(--font-body);
  border: 2px solid transparent; border-radius: var(--btn-radius);
  transition: transform .15s ease, background-color .15s ease, box-shadow .15s ease;
}
.btn--primary { background: var(--color-accent); color: var(--color-on-accent); }
.btn--secondary { background: transparent; color: var(--color-ink); border-color: currentColor; }
.btn:hover { transform: translateY(-2px); }
.btn:active { transform: translateY(0); }
.btn:focus-visible { outline: 3px solid var(--color-ink); outline-offset: 3px; }
.btn[disabled], .btn[aria-disabled="true"] { opacity: .5; cursor: not-allowed; transform: none; }
@media (prefers-reduced-motion: reduce) { .btn { transition: none; } }
```

Warna `--color-on-accent` diambil dari kolom "Label terbaik di atas aksen" di palettes.md.
