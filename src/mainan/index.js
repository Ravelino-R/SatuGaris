import antre from './antre.js'
import lapang from './lapang.js'
import queryclinic from './queryclinic.js'
import flashcrowd from './flashcrowd.js'
import bughunt from './bughunt.js'
import topupshop from './topupshop.js'
import mytv from './mytv.js'
import webtravel from './webtravel.js'
import kitchenware from './kitchenware.js'
import pesawat from './pesawat.js'

// Kuncinya sama dengan `id` proyek di src/isi. Tiap mainan punya:
//   langkah(dt, penunjuk)  majukan waktu; penunjuk = { x, y } atau null
//   garis()                titik-titik satu goresan, dari tepi kiri ke tepi kanan
//   bawah(g), atas(g)      isian di belakang dan di depan garis (lihat src/kuas.js)
//   aksi()                 tombol di teks proyek
//   tekan(p), geser(p), lepas(ketuk)   sentuhan langsung; geser dan lepas boleh tidak ada
//   nilai()                bahan kalimat status di src/teks.js
export const mainan = { antre, lapang, queryclinic, flashcrowd, bughunt, topupshop, mytv, webtravel, kitchenware, pesawat }
