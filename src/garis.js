// Mesin garis: satu goresan dari 640 titik di kanvas seukuran layar.
// Tiap adegan memberi jalur tujuan; titik-titiknya ditarik ke sana dengan pegas.
import { bagiRata } from './jalur.js'
import { buatSenar } from './senar.js'
import { buatKuas } from './kuas.js'

const N = 640
const LUAR = 24 // garis berlanjut sejauh ini ke luar layar

// adegan: { jenis: 'pembuka' | 'mainan' | 'tentang', el, panggung?, mainan?, wadah?, ujung? }
export function buatGaris(kanvas, { diam, saatHuruf, saatStatus }) {
  const ctx = kanvas.getContext('2d')
  const pos = new Float32Array(N * 2)
  const laju = new Float32Array(N * 2)
  const tuju = new Float32Array(N * 2)
  const senar = buatSenar()

  let adegan = []
  let kini = null
  let sejak = 9
  let buka = 0 // bagian garis yang sudah tergambar saat halaman dibuka
  let L = 0
  let T = 0
  let jangkar = null // letak adegan di bingkai sebelumnya, untuk mengikuti gulir
  let penunjuk = null
  let tekan = null
  let palet = {}

  const ukur = () => {
    const skala = Math.min(2, devicePixelRatio || 1)
    L = kanvas.clientWidth
    T = kanvas.clientHeight
    kanvas.width = Math.round(L * skala)
    kanvas.height = Math.round(T * skala)
    ctx.setTransform(skala, 0, 0, skala, 0, 0)
  }

  const bacaWarna = () => {
    const ambil = (el) => {
      const g = getComputedStyle(el)
      const v = (n) => g.getPropertyValue(n).trim()
      return { garis: v('--garis'), muda: v('--ungu-muda'), dasar: v('--dasar'), tinta: v('--tinta'), huruf: v('--huruf-judul') }
    }
    palet = { atas: ambil(document.documentElement), bawah: ambil(document.getElementById('kontak')) }
  }

  const pilih = () => {
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4) return adegan.at(-1)
    const acuan = innerHeight * (dua() ? 0.5 : 0.72)
    let hasil = adegan[0]
    for (const a of adegan) if (a.el.getBoundingClientRect().top <= acuan) hasil = a
    return hasil
  }

  // Dua kolom: garis turun di antara teks dan panggung. Satu kolom: garis masuk dari kiri layar.
  const dua = () => getComputedStyle(document.documentElement).getPropertyValue('--kolom').trim() === '2'

  const bingkai = (a) => {
    const r = a.panggung.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top + r.height * 0.52, u: Math.min(r.width / 2.15, r.height / 1.72), kiri: r.left }
  }

  // Senar lurus antara dua titik; simpangannya tegak lurus terhadap senar.
  const lurus = (x0, y0, x1, y1) => {
    const tegak = Math.abs(y1 - y0) > Math.abs(x1 - x0)
    const titik = []
    for (let i = 0; i <= 160; i++) {
      const s = i / 160
      const d = senar.simpangan(s)
      titik.push([x0 + (x1 - x0) * s + (tegak ? d : 0), y0 + (y1 - y0) * s + (tegak ? 0 : d)])
    }
    return titik
  }

  const letakSenar = (a) => {
    const r = a.el.querySelector('[data-senar]').getBoundingClientRect()
    if (a.jenis === 'pembuka') return { x0: -LUAR, y0: r.top + r.height / 2, x1: L + LUAR, y1: r.top + r.height / 2 }
    const x = r.left + r.width / 2
    // Satu kolom: garis hanya di samping lini masa, supaya tidak menimpa teks di atasnya.
    const s = dua() ? a.el.getBoundingClientRect() : r
    const y1 = Math.min(T + LUAR, s.bottom)
    return { x0: x, y0: Math.min(y1 - 1, Math.max(-LUAR, s.top)), x1: x, y1 }
  }

  const jalur = (a) => {
    if (a.jenis !== 'mainan') {
      const { x0, y0, x1, y1 } = letakSenar(a)
      return lurus(x0, y0, x1, y1)
    }
    const b = bingkai(a)
    const titik = a.mainan.garis().map(([x, y]) => [b.x + x * b.u, b.y + y * b.u])
    const [, y0] = titik[0]
    const akhir = titik.at(-1)
    if (!a.ujung) titik.push([L + LUAR, akhir[1]])
    if (!dua()) return [[-LUAR, y0], ...titik]
    const atas = Math.min(y0, Math.max(-LUAR, a.wadah.getBoundingClientRect().top))
    const r = Math.min(30, y0 - atas)
    const belok = []
    for (let i = 0; i <= 8; i++) {
      const s = (i / 8) * (Math.PI / 2)
      belok.push([b.kiri + r - r * Math.cos(s), y0 - r + r * Math.sin(s)])
    }
    return [[b.kiri, atas], ...belok, ...titik]
  }

  const penunjukMainan = (a) => {
    if (!penunjuk) return null
    const r = a.panggung.getBoundingClientRect()
    if (penunjuk.x < r.left || penunjuk.x > r.right || penunjuk.y < r.top || penunjuk.y > r.bottom) return null
    const b = bingkai(a)
    return { x: (penunjuk.x - b.x) / b.u, y: (penunjuk.y - b.y) / b.u }
  }

  // Tanpa gerakan: jalankan waktunya sekaligus, lalu tampilkan hasil akhirnya.
  const lompatWaktu = (m) => {
    if (diam()) for (let i = 0; i < 108; i++) m.langkah(1 / 60, null)
  }

  const gambarAdegan = (warna) => {
    const m = kini.jenis === 'mainan' && kini.mainan
    const b = m && bingkai(kini)
    const kuas = buatKuas(ctx, warna)
    // Isian muncul setelah garisnya sampai.
    const tampak = Math.min(1, Math.max(0, (sejak - 0.35) * 3))
    const isian = (nama) => {
      if (!m || (tampak < 1 && !diam())) return
      ctx.save()
      ctx.translate(b.x, b.y)
      ctx.scale(b.u, b.u)
      m[nama](kuas)
      ctx.restore()
    }
    isian('bawah')
    ctx.beginPath()
    ctx.moveTo(pos[0], pos[1])
    const banyak = Math.max(2, Math.round(N * buka))
    for (let i = 1; i < banyak; i++) ctx.lineTo(pos[i * 2], pos[i * 2 + 1])
    ctx.strokeStyle = warna.garis
    ctx.lineWidth = L < 700 ? 4 : 5.5
    ctx.lineCap = ctx.lineJoin = 'round'
    ctx.stroke()
    isian('atas')
  }

  const gambar = () => {
    ctx.clearRect(0, 0, L, T)
    const batas = document.getElementById('kontak').getBoundingClientRect().top
    const potong = (y0, y1, warna) => {
      if (y1 <= y0) return
      ctx.save()
      ctx.beginPath()
      ctx.rect(0, y0, L, y1 - y0)
      ctx.clip()
      gambarAdegan(warna)
      ctx.restore()
    }
    potong(0, Math.min(T, batas), palet.atas)
    potong(Math.max(0, batas), T, palet.bawah)
  }

  // `dt` boleh besar di perangkat lambat; pegas dan mainan dihitung dalam langkah kecil.
  const maju = (dt) => {
    const kali = Math.max(1, Math.ceil(dt * 60))
    const h = dt / kali
    const baru = pilih()
    if (baru !== kini) {
      kini?.mainan?.lepas?.(false)
      senar.diamkan()
      tekan = null
      kini = baru
      sejak = 0
      jangkar = null
      if (kini.mainan) lompatWaktu(kini.mainan)
    }
    sejak += dt
    buka = diam() ? 1 : Math.min(1, buka + dt / 0.9)

    if (kini.mainan) {
      const p = penunjukMainan(kini)
      if (!diam()) for (let n = 0; n < kali; n++) kini.mainan.langkah(h, p)
      if (!tekan) saatStatus(kini)
    } else senar.langkah(dt)

    bagiRata(jalur(kini), N, tuju)

    // Saat halaman digulir, garis ikut bergeser utuh supaya tidak tertinggal.
    const y = (kini.panggung ?? kini.el).getBoundingClientRect().top
    if (jangkar !== null && y !== jangkar) for (let i = 1; i < N * 2; i += 2) pos[i] += y - jangkar
    jangkar = y

    if (diam()) {
      pos.set(tuju)
      laju.fill(0)
    } else if (kini.jenis !== 'mainan' && sejak > 1.2) {
      pos.set(tuju) // senar sudah punya geraknya sendiri
      laju.fill(0)
    } else {
      for (let i = 0; i < N * 2; i++) {
        // Perubahan bentuk merambat dari pangkal ke ujung garis.
        const s = Math.min(1, Math.max(0, (sejak * 2.4 - (i / (N * 2)) * 0.55) / 0.3))
        const k = 330 * s
        const r = 14 + 12 * s
        for (let n = 0; n < kali * 2; n++) {
          laju[i] += ((tuju[i] - pos[i]) * k - laju[i] * r) * (h / 2)
          pos[i] += laju[i] * (h / 2)
        }
      }
    }
    if (kini.jenis === 'pembuka') saatHuruf((x) => senar.simpangan((x + LUAR) / (L + 2 * LUAR)))
    gambar()
  }

  // Sentuhan dan kursor
  const diSenar = (e) => {
    if (!kini || kini.jenis === 'mainan') return null
    const { x0, y0, x1, y1 } = letakSenar(kini)
    const tegak = kini.jenis === 'tentang'
    return tegak ? { s: (e.clientY - y0) / (y1 - y0), d: e.clientX - x0 } : { s: (e.clientX - x0) / (x1 - x0), d: e.clientY - y0 }
  }
  const lokal = (e) => {
    const b = bingkai(kini)
    return { x: (e.clientX - b.x) / b.u, y: (e.clientY - b.y) / b.u }
  }
  let dSebelum = null

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'touch' || tekan) penunjuk = { x: e.clientX, y: e.clientY }
    if (!kini || diam() && !tekan) return
    if (kini.jenis === 'mainan') {
      if (!tekan) return
      tekan.jauh = Math.max(tekan.jauh, Math.hypot(e.clientX - tekan.x, e.clientY - tekan.y))
      kini.mainan.geser?.(lokal(e))
      lompatWaktu(kini.mainan)
      return
    }
    const p = diSenar(e)
    const kuat = kini.jenis === 'tentang' ? 40 : 110
    if (tekan) senar.tahan(p.s, Math.max(-kuat, Math.min(kuat, p.d)))
    else if (dSebelum !== null && Math.sign(p.d) !== Math.sign(dSebelum) && Math.abs(p.d - dSebelum) < 400) {
      const a = Math.min(kuat * 0.45, 8 + Math.abs(p.d - dSebelum) * 0.8)
      senar.petik(p.s, Math.sign(p.d - dSebelum) * a)
    }
    dSebelum = p.d
  })

  addEventListener('pointerdown', (e) => {
    if (!kini || e.button > 0) return
    if (kini.jenis === 'mainan') {
      if (!kini.panggung.contains(e.target)) return
      penunjuk = { x: e.clientX, y: e.clientY }
      if (kini.mainan.tekan(lokal(e))) tekan = { x: e.clientX, y: e.clientY, jauh: 0 }
      lompatWaktu(kini.mainan)
      return
    }
    if (diam() || e.target.closest('a, button')) return
    const p = diSenar(e)
    if (Math.abs(p.d) > 44) return
    if (e.pointerType === 'touch') senar.petik(p.s, kini.jenis === 'tentang' ? 18 : 40)
    else tekan = { x: e.clientX, y: e.clientY, jauh: 0 }
  })

  const lepas = (e) => {
    if (tekan && kini?.jenis === 'mainan') {
      kini.mainan.lepas?.(e.type === 'pointerup' && tekan.jauh < 10)
      lompatWaktu(kini.mainan)
    } else if (tekan) senar.lepas()
    tekan = null
    dSebelum = null
    if (e.pointerType === 'touch') penunjuk = null
  }
  addEventListener('pointerup', lepas)
  addEventListener('pointercancel', lepas)
  document.documentElement.addEventListener('pointerleave', () => { penunjuk = dSebelum = null })
  new ResizeObserver(ukur).observe(kanvas)

  let lalu = 0
  const putar = (kiniMs) => {
    const dt = Math.min(0.25, Math.max(0, (kiniMs - lalu) / 1000))
    lalu = kiniMs
    maju(dt)
    requestAnimationFrame(putar)
  }

  return {
    bacaWarna,
    pasang(baru) {
      const lama = adegan.length > 0
      adegan = baru
      kini = null
      if (lama) return
      ukur()
      bagiRata(jalur(adegan[0]), N, pos)
      requestAnimationFrame((ms) => {
        lalu = ms
        putar(ms)
      })
    },
    petik: (s, a) => !diam() && senar.petik(s, a),
    jalankan(m) {
      m.aksi()
      lompatWaktu(m)
    },
  }
}
