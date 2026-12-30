import { Jalur } from '../jalur.js'

// Penutup: garisnya berakhir di sini sebagai pesawat kertas.
export default function pesawat() {
  let u = 0 // 0 = hinggap, 1 = sudah keluar layar
  let terbang = false
  let t = 0
  let kali = 0

  const letak = () => {
    const e = u * u
    return { x: 0.42 + e * 3.2, y: -0.18 - e * 2.2 + Math.sin(t * 1.6) * 0.03, arah: -0.32 - e * 0.25 }
  }
  const badan = ({ x, y, arah }, titik) =>
    titik.map(([a, b]) => [x + a * Math.cos(arah) - b * Math.sin(arah), y + a * Math.sin(arah) + b * Math.cos(arah)])

  return {
    langkah(dt) {
      t += dt
      if (!terbang) return
      u += dt / 1.3
      if (u >= 1.25) {
        u = 0
        terbang = false
      }
    },
    garis() {
      const p = letak()
      const [ekor] = badan(p, [[-0.36, 0.06]])
      const j = new Jalur().ke([-1, 0.6]).kurva([-0.6, 0.6], [-0.35, 0.45], [-0.32, 0.12], 20)
      j.kurva([-0.3, -0.16], [-0.66, -0.16], [-0.62, 0.14], 18)
      j.kurva([-0.58, 0.42], [-0.15, 0.4], ekor, 24)
      return j.ke(...badan(p, [[-0.3, -0.24], [0.42, 0], [-0.36, 0.06], [-0.3, -0.24], [0.42, 0], [-0.2, 0.26], [-0.22, 0.05], [0.42, 0]])).titik
    },
    bawah(g) {
      const p = letak()
      g.bidang(badan(p, [[-0.3, -0.24], [0.42, 0], [-0.36, 0.06]]), g.warna.muda)
      g.bidang(badan(p, [[-0.22, 0.05], [0.42, 0], [-0.2, 0.26]]), g.warna.garis)
    },
    atas() {},
    aksi() {
      if (terbang) return
      terbang = true
      kali++
    },
    tekan() {
      this.aksi()
      return true
    },
    nilai: () => [kali],
  }
}
