import { Jalur } from '../jalur.js'

export default function mytv() {
  let putar = false
  let t = 0
  let buka = 0 // 0 = segitiga, 1 = gambar bergerak

  return {
    langkah(dt) {
      if (putar) t += dt
      buka += ((putar ? 1 : 0) - buka) * (1 - Math.exp(-dt * 9))
    },
    garis() {
      const goyang = putar ? Math.sin(t * 9) * 0.02 : 0
      const r = 0.12
      return new Jalur()
        .ke([-1, 0.65], [-0.5, 0.65], [-0.42, 0.48], [-0.66 + r, 0.48])
        .busur(-0.66 + r, 0.48 - r, r, Math.PI / 2, Math.PI)
        .busur(-0.66 + r, -0.32 + r, r, Math.PI, Math.PI * 1.5)
        .ke([-0.06, -0.32], [-0.32 + goyang, -0.72], [0, -0.32], [0.26 - goyang, -0.78], [0.06, -0.32], [0.66 - r, -0.32])
        .busur(0.66 - r, -0.32 + r, r, -Math.PI / 2, 0)
        .busur(0.66 - r, 0.48 - r, r, 0, Math.PI / 2)
        .ke([-0.42, 0.48], [0.42, 0.48], [0.5, 0.65], [1, 0.65]).titik
    },
    bawah(g) {
      g.kotak(-0.55, -0.21, 1.1, 0.58, g.warna.muda, 0.06)
      if (buka < 0.02) return
      // Isi layar digambar langsung: bukit yang lewat dan bola yang memantul.
      g.potong(-0.55, -0.21, 1.1, 0.58, 0.06, () => {
        const bukit = [[-0.55, 0.37]]
        for (let i = 0; i <= 24; i++) {
          const x = -0.55 + (i / 24) * 1.1
          bukit.push([x, 0.37 - buka * (0.16 + 0.07 * Math.sin(x * 6 + t * 2.4) + 0.03 * Math.sin(x * 13 + t * 3.7))])
        }
        g.bidang([...bukit, [0.55, 0.37]], g.warna.garis, 0.45)
        const x = Math.sin(t * 1.1) * 0.4
        g.bulat(x, 0.12 - Math.abs(Math.sin(t * 3.2)) * 0.22, 0.06 * buka, g.warna.garis)
        g.kotak(-0.55, 0.335, 1.1 * ((t / 20) % 1), 0.035, g.warna.garis, 0)
      })
    },
    atas(g) {
      const s = 1 - buka
      if (s > 0.02) g.bidang([[-0.1 * s, 0.08 - 0.15 * s], [0.16 * s, 0.08], [-0.1 * s, 0.08 + 0.15 * s]], g.warna.garis)
    },
    aksi() {
      putar = !putar
    },
    tekan() {
      putar = !putar
      return true
    },
    nilai: () => [putar],
  }
}
