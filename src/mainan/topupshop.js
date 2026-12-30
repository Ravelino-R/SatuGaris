import { Jalur } from '../jalur.js'

const TOMBOL = [
  { x: 0.4, y: -0.27, isi: 10 },
  { x: 0.55, y: -0.12, isi: 20 },
  { x: 0.4, y: 0.03, isi: 50 },
  { x: 0.25, y: -0.12, isi: 100 },
]

export default function topupshop() {
  let saldo = 0
  let giliran = 0
  let tekanan = 0
  let kecepatan = 0
  const nyala = new Float32Array(4)
  const permata = []

  const isi = (i) => {
    saldo += TOMBOL[i].isi
    nyala[i] = 1
    kecepatan = 1.4
    for (let k = 0; k < 2 + i * 2 && permata.length < 60; k++) {
      permata.push({ x: TOMBOL[i].x, y: TOMBOL[i].y, vx: (Math.random() - 0.6) * 1.6, vy: -1.6 - Math.random() * 1.2, s: Math.random() * 3 })
    }
  }

  return {
    langkah(dt) {
      kecepatan += (-tekanan * 260 - kecepatan * 12) * dt
      tekanan += kecepatan * dt
      for (let i = 0; i < 4; i++) nyala[i] *= Math.exp(-dt * 5)
      for (const p of permata) {
        p.vy += 5 * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.s += dt * 3
      }
      while (permata[0]?.y > 3) permata.shift()
    },
    garis() {
      const a = tekanan
      return new Jalur()
        .ke([-1, 0.55], [-0.62, 0.55])
        .kurva([-0.98, 0.55], [-0.86, -0.42 + a], [-0.5, -0.45 + a])
        .kurva([-0.3, -0.47 + a], [-0.25, -0.38 + a], [0, -0.38 + a])
        .kurva([0.25, -0.38 + a], [0.3, -0.47 + a], [0.5, -0.45 + a])
        .kurva([0.86, -0.42 + a], [0.98, 0.55], [0.62, 0.55])
        .kurva([0.46, 0.55], [0.42, 0.24 + a], [0.24, 0.24 + a])
        .ke([-0.24, 0.24 + a])
        .kurva([-0.42, 0.24 + a], [-0.46, 0.55], [-0.62, 0.55])
        .ke([1, 0.55]).titik
    },
    bawah(g) {
      for (const p of permata) {
        const w = 0.05 * Math.abs(Math.cos(p.s)) + 0.012
        g.bidang([[p.x, p.y - 0.075], [p.x + w, p.y], [p.x, p.y + 0.075], [p.x - w, p.y]], g.warna.garis)
      }
    },
    atas(g) {
      const a = tekanan
      g.kotak(-0.57, -0.17 + a, 0.34, 0.1, g.warna.garis, 0.03)
      g.kotak(-0.45, -0.29 + a, 0.1, 0.34, g.warna.garis, 0.03)
      TOMBOL.forEach((t, i) => {
        g.bulat(t.x, t.y + a, 0.078 + nyala[i] * 0.02, g.warna.muda)
        g.bulat(t.x, t.y + a, 0.078 + nyala[i] * 0.02, g.warna.garis, nyala[i])
        g.teks(String(t.isi), t.x, t.y + a, 0.068, nyala[i] > 0.5 ? g.warna.dasar : g.warna.tinta)
      })
    },
    aksi() {
      isi(giliran++ % 4)
    },
    tekan(p) {
      const i = TOMBOL.findIndex((t) => Math.hypot(t.x - p.x, t.y - p.y) < 0.11)
      if (i >= 0) isi(i)
      else this.aksi()
      return true
    },
    nilai: () => [saldo],
  }
}
