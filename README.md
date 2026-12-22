# Website Gampong Suak Raya

Website informasi dan layanan dasar untuk salah satu gampong di Meulaboh, Aceh Barat dalam rangka program kerja KKNR XXX Reguler USK tahun 2026. Dibuat gratis, ringan, dan mudah dibaca warga di HP. Tahap awal memakai data dummy; backend dan hosting menyusul dari akun gampong.

## Tujuan

- Warga menemukan pengumuman, syarat surat, bansos, dan APBG dengan cepat.
- Terbuka cepat di HP murah dan sinyal lemah. Beranda saat ini sekitar 5 KB tanpa JavaScript.
- Operator gampong memperbarui isi tanpa coding.
- Biaya hosting dan perawatan Rp0.

## Fitur

| Status | Halaman |
|---|---|
| Siap | Beranda (pengumuman, jam layanan, kontak, tombol WhatsApp) |
| Berikutnya | Layanan surat, Bansos, APBG, Pengaduan |
| Menyusul | UMKM, Profil dan perangkat, Berita, Statistik, Peta |

Menu hanya menampilkan halaman yang `siap: true` di `src/data/gampong.json`. Halaman yang belum jadi tidak muncul, supaya warga tidak menemui halaman kosong.

## Teknologi

- [Astro](https://astro.build) (situs statis), CSS biasa tanpa framework tambahan
- GitHub untuk kode, Cloudflare Pages untuk hosting
- Tanpa database dan tanpa server pada tahap ini

## Struktur folder

```
src/
  data/        data dummy (JSON): gampong, pengumuman, layanan, bansos, apbg, umkm, perangkat
  lib/data.ts  satu-satunya pintu akses data
  layouts/     kerangka halaman (Base.astro)
  components/  Header dan Footer
  pages/       satu berkas = satu halaman
  styles/      global.css
public/        favicon, robots.txt, _headers (header keamanan Cloudflare)
```

Semua halaman membaca data lewat `src/lib/data.ts`. Saat backend siap, cukup ganti isi fungsi di berkas itu. Halaman tidak perlu diubah.

## Menjalankan di komputer

Butuh Node.js 22.23.4 atau lebih baru.

```bash
npm install
npm run dev       # buka http://localhost:4321
npm run build     # hasil di folder dist/
npm run preview   # coba hasil build
```

## Membuat repo Git

```bash
git init -b main
git add .
git commit -m "Kerangka awal website gampong"
git remote add origin https://github.com/<akun>/<nama-repo>.git
git push -u origin main
```

## Deploy ke Cloudflare Pages

1. Buka Cloudflare, pilih Workers & Pages, lalu hubungkan repo GitHub.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Setelah jadi, ubah `site` di `astro.config.mjs` dengan alamat sebenarnya.

## Cara memperbarui isi

- Pengumuman: tambah objek baru di `src/data/pengumuman.json` (isi `tanggal` dengan format `AAAA-BB-HH`).
- Jam layanan, kontak, dan nomor WhatsApp: `src/data/gampong.json`.
- Ubah `diperbarui` di `gampong.json` setiap kali isi berubah.
- Menampilkan halaman baru di menu: ubah `siap` menjadi `true` setelah halamannya ada.

## Data dan privasi

- Jangan simpan NIK warga di situs. Tampilkan hanya yang disamarkan (lihat `samarkanNik` di `data.ts`).
- Data asli taruh di `src/data/asli/`. Folder itu masuk `.gitignore` dan tidak boleh di-commit ke repo publik.
- Foto warga atau anak hanya dengan izin.
- Isi pengaduan tidak ditampilkan ulang di halaman publik.

## Serah terima ke gampong

- [ ] Persetujuan Keuchik dan konfirmasi bahwa situs ini boleh berdampingan dengan SIGAP
- [ ] Organisasi GitHub dan akun Cloudflare atas nama gampong, minimal dua admin
- [ ] Repo dipindah lewat Settings, Transfer ownership
- [ ] Backend dan form disambungkan, data dummy diganti data asli
- [ ] Operator tetap ditunjuk dan dilatih langsung
- [ ] Panduan operator bergambar dibuat (satu halaman per tugas)

## Lisensi

Kode memakai lisensi MIT (lihat `LICENSE`). Isi konten dan logo resmi mengikuti izin pemerintah gampong.