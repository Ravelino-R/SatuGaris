import { Jalur } from '../jalur.js'

const KOLOM = 8
const BARIS = 5
const JARAK = 0.2
const X0 = -0.7
const Y0 = -0.42

export default function queryclinic() {
  let indeks = false
  let sasaran = { k: 5, b: 3 }
  let t = 0
  const terang = new Float32Array(KOLOM * BARIS)

  const x = (k) => X0 + k * JARAK
  const y = (b) => Y0 + b * JARAK

  return {
    langkah(dt) {
      t += dt
      const kepala = (t * 22) % (KOLOM * BARIS + 14)
      for (let b = 0; b < BARIS; b++) {
        for (let k = 0; k < KOLOM; k++) {
          const urutan = b * KOLOM + (b % 2 ? KOLOM - 1 - k : k)
          let tuju
          if (indeks) tuju = k === sasaran.k && b === sasaran.b ? 1 : 0
          else tuju = Math.abs(kepala - urutan) < 3 ? 1 : 0.38
          const i = b * KOLOM + k
          terang[i] += (tuju - terang[i]) * (1 - Math.exp(-dt * 9))
        }
      }
    },
    garis() {
      const j = new Jalur().ke([-1, Y0])
      if (!indeks) {
        // Tanpa indeks: garis melewati semua blok, baris demi baris.
        for (let b = 0; b < BARIS; b++) {
          const kanan = b % 2 === 0
          const [awal, akhir] = kanan ? [x(0), x(KOLOM - 1)] : [x(KOLOM - 1), x(0)]
          j.ke([awal, y(b)], [akhir, y(b)])
          if (b < BARIS - 1) {
            const s = kanan ? 1 : -1
            j.busur(akhir, y(b) + JARAK / 2, s * (JARAK / 2), -Math.PI / 2 * s, Math.PI / 2 * s, s * (JARAK / 2))
          }
        }
        return j.ke([1, y(BARIS - 1)]).titik
      }
      // Dengan indeks: turun lewat celah antarkolom, langsung ke satu blok.
      const celah = x(sasaran.k) - JARAK / 2
      const s = 0.088
      const [cx, cy] = [x(sasaran.k), y(sasaran.b)]
      j.titik[0] = [-1, Y0 - 0.2]
      return j.ke([celah, Y0 - 0.2], [celah, cy], [cx - s, cy], [cx - s, cy - s], [cx + s, cy - s], [cx + s, cy + s],
        [cx - s, cy + s], [cx - s, cy], [celah, cy], [celah, y(BARIS - 1) + 0.2], [1, y(BARIS - 1) + 0.2]).titik
    },
    bawah(g) {
      for (let b = 0; b < BARIS; b++) {
        for (let k = 0; k < KOLOM; k++) {
          const a = terang[b * KOLOM + k]
          g.kotak(x(k) - 0.07, y(b) - 0.07, 0.14, 0.14, g.warna.muda, 0.025)
          g.kotak(x(k) - 0.07, y(b) - 0.07, 0.14, 0.14, g.warna.garis, 0.025, indeks ? a : a * 0.75)
        }
      }
    },
    atas() {},
    aksi() {
      indeks = !indeks
    },
    // Menekan sebuah blok berarti mencari baris itu.
    tekan(p) {
      const k = Math.round((p.x - X0) / JARAK)
      const b = Math.round((p.y - Y0) / JARAK)
      if (k < 0 || b < 0 || k >= KOLOM || b >= BARIS) return false
      if (indeks && k === sasaran.k && b === sasaran.b) indeks = false
      else {
        sasaran = { k, b }
        indeks = true
      }
      return true
    },
    nilai: () => [indeks ? 1 : KOLOM * BARIS, KOLOM * BARIS],
  }
}
