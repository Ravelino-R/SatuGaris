import { Jalur } from '../jalur.js'

const LANTAI = 0.55
const SISI = 0.66

export default function lapang({ diam }) {
  let sisi = -1 // tempat kok terakhir dipukul
  let u = null // kemajuan terbang 0..1; null = tergeletak
  let reli = 0
  let terbaik = 0
  let lekuk = { x: -SISI, besar: 0, t: 0 }

  const pukul = () => {
    if (diam()) {
      sisi = -sisi
      terbaik = Math.max(terbaik, ++reli)
      return
    }
    if (u === null) reli = 1
    else if (u > 0.62) {
      sisi = -sisi
      reli++
    } else return
    terbaik = Math.max(terbaik, reli)
    u = 0
    lekuk = { x: sisi * SISI, besar: 0.1, t: 0 }
  }

  const posisi = () => {
    if (u === null) return { x: sisi * SISI, y: LANTAI - 0.08, arah: Math.PI }
    const x = sisi * SISI * (1 - 2 * u)
    const y = LANTAI - 0.09 - 4 * 1.15 * u * (1 - u)
    return { x, y, arah: Math.atan2(-2 * sisi * SISI, 4 * 1.15 * (1 - 2 * u)) }
  }

  return {
    langkah(dt) {
      lekuk.t += dt
      if (u === null) return
      u += dt / Math.max(0.75, 1.25 - reli * 0.04)
      if (u >= 1) {
        sisi = -sisi
        u = null
        lekuk = { x: sisi * SISI, besar: 0.07, t: 0 }
      }
    },
    garis() {
      const d = lekuk.besar * Math.exp(-lekuk.t * 6) * Math.cos(lekuk.t * 26)
      const lantai = (x) => LANTAI + d * Math.exp(-(((x - lekuk.x) / 0.16) ** 2))
      return new Jalur()
        .grafik(-1, -0.02, lantai)
        .ke([-0.02, 0])
        .busur(0, 0, 0.02, Math.PI, Math.PI * 2)
        .grafik(0.02, 1, lantai).titik
    },
    bawah(g) {
      // Jaring tipis di kiri dan kanan tiang.
      for (let i = 0; i < 4; i++) g.ruas([-0.13, 0.05 + i * 0.075], [0.13, 0.05 + i * 0.075], g.warna.muda, 0.012)
      for (let i = -2; i <= 2; i++) g.ruas([i * 0.065, 0.05], [i * 0.065, 0.275], g.warna.muda, 0.012)
    },
    atas(g) {
      const { x, y, arah } = posisi()
      const siap = u === null || u > 0.62
      g.dalam(x, y, arah, () => {
        g.bidang([[-0.05, 0.02], [-0.13, 0.24], [0.13, 0.24], [0.05, 0.02]], siap ? g.warna.muda : g.warna.dasar)
        g.lintas([[-0.05, 0.02], [-0.13, 0.24], [0.13, 0.24], [0.05, 0.02]], g.warna.garis, 0.02)
        g.ruas([-0.09, 0.14], [0.09, 0.14], g.warna.garis, 0.014)
        g.bulat(0, 0, 0.065, g.warna.garis)
      })
    },
    aksi: pukul,
    tekan() {
      pukul()
      return true
    },
    nilai: () => [reli, terbaik],
  }
}
