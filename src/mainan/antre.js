import { Jalur } from '../jalur.js'

const ATAS = -0.62
const LEBAR = 0.36
const PANJANG = 1.02

export default function antre() {
  let nomor = 15
  let tumbuh = 1
  let tarik = 0
  let mulai = null
  const jatuh = []

  const sobek = (dariY = 0) => {
    jatuh.push({ y: dariY, v: 0.4, putar: 0, arah: nomor % 2 ? 1 : -1, nomor })
    nomor++
    tumbuh = 0
    tarik = 0
    mulai = null
  }

  return {
    langkah(dt) {
      tumbuh += (1 - tumbuh) * (1 - Math.exp(-dt * 5))
      if (mulai === null) tarik *= Math.exp(-dt * 14)
      for (const k of jatuh) {
        k.v += dt * 5
        k.y += k.v * dt
        k.putar += k.arah * dt * 0.9
      }
      while (jatuh[0]?.y > 6) jatuh.shift()
    },
    garis() {
      const bawah = ATAS + 0.1 + (PANJANG - 0.1) * tumbuh + tarik
      const tengah = (ATAS + bawah) / 2
      const r = Math.min(0.075, (bawah - ATAS) / 5)
      const j = new Jalur().ke([-1, ATAS], [-LEBAR, ATAS], [-LEBAR, tengah - r])
      j.busur(-LEBAR, tengah, r, -Math.PI / 2, Math.PI / 2).ke([-LEBAR, bawah])
      const gigi = 7
      for (let i = 0; i < gigi; i++) {
        const x = -LEBAR + (2 * LEBAR * i) / gigi
        j.ke([x + LEBAR / gigi, bawah - 0.045], [x + (2 * LEBAR) / gigi, bawah])
      }
      j.ke([LEBAR, tengah + r]).busur(LEBAR, tengah, r, Math.PI / 2, Math.PI * 1.5)
      return j.ke([LEBAR, ATAS], [1, ATAS]).titik
    },
    bawah(g) {
      for (const k of jatuh) {
        g.dalam(0, ATAS + PANJANG / 2 + k.y, k.putar, () => {
          g.kotak(-LEBAR, -PANJANG / 2, LEBAR * 2, PANJANG, g.warna.garis, 0.03)
          g.teks(label(k.nomor), 0, 0, 0.17, g.warna.dasar)
        })
      }
    },
    atas(g) {
      if (tumbuh < 0.45) return
      const bawah = ATAS + 0.1 + (PANJANG - 0.1) * tumbuh + tarik
      g.teks(label(nomor), 0, (ATAS + bawah) / 2, 0.17, g.warna.tinta, (tumbuh - 0.45) / 0.55)
    },
    aksi: () => sobek(),
    tekan(p) {
      if (Math.abs(p.x) > LEBAR + 0.1 || p.y < ATAS || p.y > ATAS + PANJANG + 0.2) return false
      mulai = p.y
      return true
    },
    geser(p) {
      if (mulai === null) return
      tarik = Math.max(0, p.y - mulai) * 0.6
      if (tarik > 0.28) sobek(tarik)
    },
    lepas(ketuk) {
      if (mulai !== null && ketuk) sobek()
      mulai = null
    },
    // Nomor terakhir yang diambil; null sebelum ada yang ditarik.
    nilai: () => [nomor > 15 ? label(nomor - 1) : null],
  }
}

const label = (n) => `A-${String(n).padStart(3, '0')}`
