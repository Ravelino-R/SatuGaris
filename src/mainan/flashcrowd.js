import { Jalur } from '../jalur.js'

const LANTAI = 0.5
const BATAS = 9

export default function flashcrowd({ diam }) {
  let n = 4
  let tumbang = 0 // sisa detik toko tutup
  let t = 0
  let lompat = new Float32Array(BATAS + 1)
  let penunjuk = null

  const lebar = () => Math.min(0.44, 1.86 / n)
  const pusat = (i) => (i - (n - 1) / 2) * lebar()

  // Makin penuh, makin gelisah.
  const naik = (i) => lompat[i] * 0.16 + Math.abs(Math.sin(t * (2 + n * 0.7) + i * 1.9)) * 0.012 * n

  return {
    langkah(dt, p) {
      t += dt
      penunjuk = p
      if (tumbang > 0) {
        tumbang -= dt
        if (tumbang <= 0) n = 4
        return
      }
      for (let i = 0; i < n; i++) {
        const dekat = p && Math.abs(p.x - pusat(i)) < lebar() / 2 && Math.abs(p.y) < 0.7
        lompat[i] += ((dekat ? 1 : 0) - lompat[i]) * (1 - Math.exp(-dt * 10))
      }
    },
    garis() {
      if (tumbang > 0) {
        return new Jalur().ke([-1, -0.35], [-0.62, -0.42], [-0.5, -0.2], [-0.36, -0.5], [-0.2, 0.1], [-0.08, -0.12],
          [0.08, LANTAI - 0.06], [0.2, LANTAI - 0.16], [0.3, LANTAI], [1, LANTAI]).titik
      }
      const j = new Jalur().ke([-1, LANTAI])
      const s = Math.min(1, lebar() / 0.36)
      for (let i = 0; i < n; i++) {
        const c = pusat(i)
        const w = lebar() * 0.43
        const angkat = naik(i)
        const kepala = 0.125 * (0.55 + 0.45 * s)
        const leher = LANTAI - 0.44 - angkat
        j.ke([c - w, LANTAI - angkat * 0.6]).kurva([c - w, leher + 0.12], [c - w * 0.7, leher + 0.03], [c - 0.02, leher], 10)
        j.busur(c, leher - kepala, kepala, Math.PI * 0.55, Math.PI * 2.45)
        j.kurva([c + w * 0.7, leher + 0.03], [c + w, leher + 0.12], [c + w, LANTAI - angkat * 0.6], 10)
      }
      return j.ke([1, LANTAI]).titik
    },
    bawah(g) {
      if (tumbang > 0) return
      // Pembeli terdepan, yang sedang dilayani.
      const s = Math.min(1, lebar() / 0.36)
      const r = 0.125 * (0.55 + 0.45 * s)
      g.bulat(pusat(n - 1), LANTAI - 0.44 - naik(n - 1) - r, r, g.warna.muda)
    },
    atas() {},
    aksi() {
      if (tumbang > 0) {
        // Tanpa gerakan, waktu tidak berjalan sendiri: tombolnya yang membuka toko lagi.
        if (diam()) [tumbang, n] = [0, 4]
        return
      }
      if (n === BATAS) {
        tumbang = 2.2
        lompat = new Float32Array(BATAS + 1)
      } else n++
    },
    tekan() {
      this.aksi()
      return true
    },
    nilai: () => [tumbang > 0 ? 0 : n, BATAS],
  }
}
