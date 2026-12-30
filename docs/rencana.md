# Satu Garis: rencana kerja

**Rancangan:** `docs/rancangan.md`. Dikerjakan langsung dalam satu sesi.
**Susunan:** kanvas tetap seukuran layar menggambar satu garis dari 640 titik. Tiap mainan mengembalikan jalur; mesin membagi rata titiknya dan menariknya dengan pegas.

- [x] **1. Isi dan tes.** `src/isi/{id,en}.js` (`export default { profil, proyek, tentang, kontak }`), `src/teks.js`, `src/bahasa.js`. Tes: pasangan bahasa lengkap, gambar ada, tiap proyek punya mainan.
- [x] **2. Jalur dan senar.** `src/jalur.js` (`Jalur`, `bagiRata(titik, n)`), `src/senar.js` (`petik`, `tahan`, `lepas`, `simpangan`). Tes: ujung tetap, jarak rata, senar kembali diam.
- [x] **3. Sembilan mainan dan pesawat.** `src/mainan/*.js`: `{ langkah, garis, bawah, atas, aksi, tekan, lepas, nilai }`. Tes: jalur selalu berupa angka wajar setelah dimainkan, dan `aksi` mengubah `nilai`.
- [x] **4. Mesin dan halaman.** `src/garis.js`, `src/main.js`, `src/style.css`, `index.html`.
- [x] **5. Uji di browser.** 1440, 768, 375, 320 px; terang, gelap; papan ketik; kurangi gerakan.

**Yang mudah luput:** sentuhan tidak boleh menahan gulir; ganti bahasa di tengah halaman; layar diputar; tab lama tersembunyi (dt besar); tombol ditekan berulang dengan cepat.
