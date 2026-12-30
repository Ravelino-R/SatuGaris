import { Jalur } from '../jalur.js'

const TANAH = 0.45

export default function webtravel() {
  let tuju = 0.25 // 0 = terbit di kiri, 1 = terbenam di kanan
  let u = 0.25
  let t = 0
  let pegang = false

  const atur = (p) => {
    const s = Math.atan2(TANAH - p.y, p.x) // 0 = kanan, pi = kiri
    tuju = 1 - Math.min(Math.PI, Math.max(0, s < -Math.PI / 2 ? Math.PI : s)) / Math.PI
  }

  return {
    langkah(dt) {
      t += dt
      u += (tuju - u) * (1 - Math.exp(-dt * 8))
    },
    garis() {
      const ombak = (x) => TANAH + 0.12 + Math.sin(x * 26 - t * 2.6) * 0.028
      return new Jalur()
        .grafik(-1, -0.66, ombak, 24)
        .kurva([-0.6, TANAH], [-0.35, 0.15], [-0.22, -0.28])
        .kurva([-0.19, -0.34], [-0.17, -0.27], [-0.13, -0.25])
        .kurva([-0.09, -0.23], [-0.07, -0.31], [-0.03, -0.27])
        .kurva([0.06, 0.05], [0.16, 0.36], [0.3, TANAH])
        .ke([0.4, TANAH], [0.4, 0.16], [0.33, 0.16], [0.59, -0.08], [0.85, 0.16], [0.78, 0.16], [0.78, TANAH], [1, TANAH]).titik
    },
    bawah(g) {
      const s = Math.PI * (1 - u)
      const x = Math.cos(s) * 0.8
      const y = TANAH - Math.sin(s) * 1.08
      const tinggi = Math.sin(s)
      g.potong(-1.2, -1.2, 2.4, 1.2 + TANAH, 0, () => g.bulat(x, y, 0.17 - tinggi * 0.03, g.warna.garis))
      // Gunung menutupi matahari.
      g.bidang(this.garis().slice(25, 81).concat([[0.3, TANAH + 0.02], [-0.62, TANAH + 0.02]]), g.warna.dasar)
      g.bidang([[0.4, TANAH], [0.4, 0.16], [0.33, 0.16], [0.59, -0.08], [0.85, 0.16], [0.78, 0.16], [0.78, TANAH]], g.warna.dasar)
      const lampu = Math.min(1, Math.max(0, (u - 0.72) * 6))
      g.kotak(0.47, 0.21, 0.1, 0.1, g.warna.muda, 0.01)
      g.kotak(0.47, 0.21, 0.1, 0.1, g.warna.garis, 0.01, lampu)
      g.kotak(0.63, 0.21, 0.09, TANAH - 0.21, g.warna.muda, 0.01)
    },
    atas() {},
    aksi() {
      tuju = tuju > 0.9 ? 0.08 : Math.min(1, tuju + 0.25)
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
    // 0 pagi, 1 siang, 2 sore, 3 matahari terbenam
    nilai: () => [tuju < 0.35 ? 0 : tuju < 0.62 ? 1 : tuju < 0.9 ? 2 : 3],
  }
}
