import { Jalur } from '../jalur.js'

const LANTAI = 0.62
const MEJA = 0.08
const KIRI = -0.78
const KANAN = 0.78

export default function kitchenware() {
  let tuju = 0.35
  let g01 = 0.35
  let pegang = false
  const batas = () => KIRI + (KANAN - KIRI) * g01
  const atur = (p) => {
    tuju = Math.min(1, Math.max(0, (p.x - KIRI) / (KANAN - KIRI)))
  }

  return {
    langkah(dt) {
      g01 += (tuju - g01) * (1 - Math.exp(-dt * 12))
    },
    garis() {
      const j = new Jalur()
        .ke([-1, LANTAI], [-0.72, LANTAI], [-0.72, MEJA], [KIRI, MEJA], [KIRI, MEJA - 0.07], [-0.5, MEJA - 0.07])
        .ke([-0.5, -0.12], [-0.6, -0.12], [-0.6, -0.17], [-0.5, -0.17], [-0.5, -0.24]) // panci dan gagangnya
        .kurva([-0.48, -0.36], [-0.34, -0.38], [-0.29, -0.38], 10)
        .busur(-0.25, -0.41, 0.045, Math.PI * 0.75, Math.PI * 2.25)
        .kurva([-0.16, -0.38], [-0.02, -0.36], [0, -0.24], 10)
        .ke([0, -0.17], [0.1, -0.17], [0.1, -0.12], [0, -0.12], [0, MEJA - 0.07])
        .ke([0.34, MEJA - 0.07], [0.34, -0.34])
        .busur(0.45, -0.34, 0.11, Math.PI, Math.PI * 2) // keran
        .ke([0.56, -0.26], [0.56, -0.34])
        .busur(0.45, -0.34, 0.11, 0, -Math.PI)
        .ke([0.34, MEJA - 0.07], [KANAN, MEJA - 0.07], [KANAN, MEJA], [0.72, MEJA], [0.72, LANTAI], [1, LANTAI])
      // Bagian yang belum jadi masih goresan tangan.
      const x0 = batas()
      return rapatkan(j.titik).map(([x, y]) => {
        const k = Math.min(1, Math.max(0, (x - x0) * 8))
        return [x + Math.sin(y * 31 + x * 9) * 0.012 * k, y + Math.sin(x * 23 + y * 11) * 0.016 * k]
      })
    },
    bawah(g) {
      const x0 = batas()
      g.potong(-1, -1, x0 + 1, 2, 0, () => {
        g.kotak(-0.72, MEJA, 1.44, LANTAI - MEJA, g.warna.muda, 0)
        g.kotak(KIRI, MEJA - 0.07, KANAN - KIRI, 0.07, g.warna.garis, 0)
        g.kotak(-0.5, -0.24, 0.5, MEJA + 0.17, g.warna.garis, 0.03)
        g.elips(-0.25, -0.24, 0.25, 0.14, g.warna.garis)
        for (let i = 0; i < 4; i++) {
          g.kotak(-0.68 + i * 0.345, MEJA + 0.05, 0.32, LANTAI - MEJA - 0.1, g.warna.dasar, 0.02)
          g.kotak(-0.55 + i * 0.345, MEJA + 0.1, 0.06, 0.02, g.warna.garis, 0.01)
        }
      })
    },
    atas(g) {
      const x0 = batas()
      g.ruas([x0, -0.62], [x0, LANTAI], g.warna.tinta, 0.01)
      g.bulat(x0, -0.62, 0.075, g.warna.tinta)
      g.bidang([[x0 - 0.05, -0.62], [x0 - 0.015, -0.65], [x0 - 0.015, -0.59]], g.warna.dasar)
      g.bidang([[x0 + 0.05, -0.62], [x0 + 0.015, -0.65], [x0 + 0.015, -0.59]], g.warna.dasar)
    },
    aksi() {
      tuju = tuju > 0.95 ? 0 : Math.min(1, tuju + 0.35)
    },
    tekan(p) {
      pegang = true
      atur(p)
      return true
    },
    geser(p) {
      if (pegang) atur(p)
    },
    lepas() {
      pegang = false
    },
    nilai: () => [Math.round(tuju * 20) * 5],
  }
}

// Tambah titik antara supaya garis lurus pun bisa bergelombang.
function rapatkan(titik) {
  const hasil = [titik[0]]
  for (let i = 1; i < titik.length; i++) {
    const [a, b] = [titik[i - 1], titik[i]]
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.03)
    for (let k = 1; k <= n; k++) hasil.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n])
  }
  return hasil
}
