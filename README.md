# Satu Garis

Portofolio 2D Ravelino Radissey. Satu garis ungu mengalir di halaman dan berubah bentuk menjadi mainan kecil di tiap proyek. Dibuat dengan Vite dan JavaScript biasa. Rancangan: `docs/rancangan.md`.

**[Buka webnya: ravelino-r.github.io/SatuGaris](https://ravelino-r.github.io/SatuGaris/)** | **[English version](https://ravelino-r.github.io/SatuGaris/?lang=en)**

## Perintah

Kalau Node dipasang lewat fnm, tambahkan `fnm exec --using=default` di depan.

- `npm ci`: pasang kebutuhan proyek.
- `npm run dev`: jalankan di komputer sendiri.
- `npm test`: periksa isi dua bahasa, gambar, senar, dan semua mainan.
- `npm run build`: hasil akhir di `dist`.

## Mengubah isi

Teks proyek, pengalaman, dan kontak ada di `src/isi/id.js` dan `src/isi/en.js`; keduanya harus berpasangan. Teks tombol ada di `src/teks.js`. Isi ini salinan dari WebPortofolio, jadi perubahan data perlu dilakukan di kedua proyek.

**Menambah proyek:** simpan gambar di `public/proyek/nama/`, tambahkan proyeknya di kedua file isi, buat mainannya di `src/mainan/nama.js`, daftarkan di `src/mainan/index.js`, lalu beri nama tombol dan kalimat statusnya di `src/teks.js`. `npm test` memberi tahu yang belum lengkap. Sesuaikan juga kata "Sembilan karya" di `src/teks.js`.

## Berkas

| File | Isi |
| --- | --- |
| `src/garis.js` | Mesin garis: pegas, gulir, sentuhan |
| `src/jalur.js`, `src/senar.js`, `src/kuas.js` | Bentuk goresan, getaran senar, isian warna |
| `src/mainan/` | Satu file untuk tiap mainan |
| `src/halaman.js`, `src/style.css` | Susunan dan gaya halaman |
| `src/main.js` | Bahasa, gerakan, penampil gambar |

## Menerbitkan

Setiap perubahan di `main` diuji, dibangun, lalu terbit ke GitHub Pages (`.github/workflows/terbitkan.yml`). Kalau tes gagal, versi lama tetap online.
