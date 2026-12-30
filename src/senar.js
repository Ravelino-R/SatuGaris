// Senar yang kedua ujungnya terikat. Simpangannya dihitung sebagai jumlah nada dasar dan nada atasnya.
const NADA = 14

export function buatSenar() {
  const besar = new Float64Array(NADA)
  const fase = new Float64Array(NADA)
  let ditahan = null // { s, a }: sedang ditarik di posisi s sejauh a

  const segitiga = (s, p) => (s < p ? s / p : (1 - s) / (1 - p))

  return {
    // Lepaskan senar yang ditarik sejauh `a` di posisi `s` (0 sampai 1).
    petik(s, a) {
      const p = Math.min(0.95, Math.max(0.05, s))
      for (let n = 1; n <= NADA; n++) {
        // Getaran yang masih berjalan diteruskan sebagai simpangan awal yang baru.
        const sisa = besar[n - 1] * Math.cos(fase[n - 1])
        besar[n - 1] = sisa + ((2 * a) / (n * n * Math.PI * Math.PI * p * (1 - p))) * Math.sin(n * Math.PI * p)
        fase[n - 1] = 0
      }
    },
    tahan(s, a) {
      besar.fill(0)
      ditahan = { s: Math.min(0.95, Math.max(0.05, s)), a }
    },
    lepas() {
      if (!ditahan) return
      const { s, a } = ditahan
      ditahan = null
      this.petik(s, a)
    },
    langkah(dt) {
      for (let n = 1; n <= NADA; n++) {
        fase[n - 1] += dt * 13 * n
        besar[n - 1] *= Math.exp(-dt * (0.9 + n * 0.55))
      }
    },
    diamkan() {
      besar.fill(0)
      ditahan = null
    },
    simpangan(s) {
      if (s <= 0 || s >= 1) return 0
      if (ditahan) return ditahan.a * segitiga(s, ditahan.s)
      let y = 0
      for (let n = 1; n <= NADA; n++) y += besar[n - 1] * Math.cos(fase[n - 1]) * Math.sin(n * Math.PI * s)
      return y
    },
  }
}
