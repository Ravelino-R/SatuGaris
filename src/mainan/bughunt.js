import { Jalur } from '../jalur.js'

const LANTAI = 0.7
const RUMAH = [[0.1, -0.1], [-0.5, -0.3], [0.5, 0.05], [-0.3, 0.2], [0.45, -0.4], [-0.55, 0.1]]

export default function bughunt({ diam }) {
  let [x, y] = RUMAH[0]
  let arah = 0.5 // 0 = menghadap atas
  let vx = 0
  let vy = 0
  let kaki = 0
  let t = 0
  let gulung = 0 // sisa detik tergulung setelah tertangkap
  let tertangkap = 0

  const tangkap = () => {
    if (gulung > 0) return
    tertangkap++
    gulung = 1.1
    vx = vy = 0
  }

  return {
    langkah(dt, p) {
      t += dt
      if (gulung > 0) {
        gulung -= dt
        if (gulung <= 0) [x, y] = RUMAH[tertangkap % RUMAH.length]
        return
      }
      if (diam()) return
      // Jalan-jalan pelan; kabur kalau kursor mendekat.
      let ax = Math.cos(t * 0.7) * 0.35 - x * 0.5
      let ay = Math.sin(t * 1.1) * 0.35 - (y + 0.1) * 0.5
      const d = p ? Math.hypot(x - p.x, y - p.y) : 9
      if (d < 0.6) {
        ax += ((x - p.x) / (d + 0.05)) * 5 * (0.7 - d)
        ay += ((y - p.y) / (d + 0.05)) * 5 * (0.7 - d)
      }
      vx = (vx + ax * dt) * Math.exp(-dt * 1.6)
      vy = (vy + ay * dt) * Math.exp(-dt * 1.6)
      x += vx * dt
      y += vy * dt
      if (Math.abs(x) > 0.68) { x = Math.sign(x) * 0.68; vx *= -0.8 }
      if (y < -0.55 || y > 0.28) { y = Math.min(0.28, Math.max(-0.55, y)); vy *= -0.8 }
      const laju = Math.hypot(vx, vy)
      kaki += dt * (3 + laju * 45)
      if (laju > 0.02) {
        const tuju = Math.atan2(vx, -vy)
        arah += Math.atan2(Math.sin(tuju - arah), Math.cos(tuju - arah)) * (1 - Math.exp(-dt * 5))
      }
    },
    garis() {
      const ke = (a, b) => [x + a * Math.cos(arah) - b * Math.sin(arah), y + a * Math.sin(arah) + b * Math.cos(arah)]
      const [ex, ey] = ke(0, 0.3)
      const j = new Jalur().ke([-1, LANTAI], [Math.max(-0.95, x - 0.45), LANTAI])
      if (gulung > 0) {
        j.kurva([x, LANTAI], [x, LANTAI], [x, y + 0.2]).busur(x, y, 0.2, Math.PI / 2, Math.PI * 2.5)
      } else {
        const [dx, dy] = ke(0, 0.55)
        j.kurva([x - 0.1, LANTAI], [dx, dy], [ex, ey])
        const badan = []
        // Dari ekor memutari sisi kiri, kepala, lalu sisi kanan.
        const kakiDi = [135, 180, 218, 322, 360, 405]
        const sungut = [255, 285]
        for (let s = 90; s <= 450; s += 5) {
          const r = (s * Math.PI) / 180
          const kepala = Math.exp(-(((s - 270) / 24) ** 2)) * 0.07
          const px = Math.cos(r) * 0.2
          const py = Math.sin(r) * 0.3 - kepala
          badan.push([px, py])
          const i = kakiDi.findIndex((k) => k >= s && k < s + 5)
          if (i >= 0) {
            const ayun = Math.sin(kaki + i * 2.1) * 0.05
            const sisi = Math.sign(px)
            badan.push([px + sisi * 0.11, py - 0.03 + ayun], [px + sisi * 0.17, py + 0.07 + ayun], [px + sisi * 0.11, py - 0.03 + ayun], [px, py])
          }
          if (sungut.includes(s)) {
            const sisi = s < 270 ? -1 : 1
            badan.push([px + sisi * 0.03, py - 0.1], [px + sisi * 0.1, py - 0.15], [px + sisi * 0.03, py - 0.1], [px, py])
          }
        }
        j.ke(...badan.map(([a, b]) => ke(a, b))).ke([ex, ey])
        j.kurva([dx, dy], [x + 0.1, LANTAI], [Math.min(0.95, x + 0.45), LANTAI])
      }
      return j.ke([1, LANTAI]).titik
    },
    bawah(g) {
      if (gulung > 0) return g.bulat(x, y, 0.2, g.warna.muda)
      g.dalam(x, y, arah, () => g.elips(0, 0, 0.2, 0.3, g.warna.muda))
    },
    atas(g) {
      if (gulung > 0) return
      g.dalam(x, y, arah, () => {
        g.ruas([0, -0.2], [0, 0.28], g.warna.garis, 0.02)
        for (const [a, b] of [[-0.1, -0.05], [0.1, -0.05], [-0.09, 0.12], [0.09, 0.12]]) g.bulat(a, b, 0.034, g.warna.garis)
      })
    },
    aksi: tangkap,
    tekan(p) {
      if (Math.hypot(p.x - x, p.y - y) < 0.36) tangkap()
      return true
    },
    nilai: () => [tertangkap],
  }
}
