import '@fontsource-variable/funnel-display/wght.css'
import '@fontsource-variable/funnel-sans/wght.css'
import './style.css'
import { isiBahasa, pilihBahasa } from './bahasa.js'
import { mainan as pabrik } from './mainan/index.js'
import { buatGaris } from './garis.js'
import { halaman } from './halaman.js'

const akar = document.documentElement
const $ = (s, el = document) => el.querySelector(s)

// Penyimpanan bisa ditolak browser; halaman tetap harus jalan.
const simpan = {
  baca(k) { try { return localStorage.getItem(k) } catch { return null } },
  tulis(k, v) { try { localStorage.setItem(k, v) } catch { /* dibiarkan */ } },
}

const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)')
let diam = kurangiGerak.matches
const mainan = Object.fromEntries(Object.entries(pabrik).map(([id, buat]) => [id, buat({ diam: () => diam })]))
let bahasa = pilihBahasa(location.search, simpan.baca('bahasa'), navigator.languages ?? [navigator.language])
let isi
let huruf = []

const garis = buatGaris($('#garis'), {
  diam: () => diam,
  // Huruf di atas senar hanya terdorong ke atas, huruf di bawahnya hanya ke bawah.
  saatHuruf(simpangan) {
    for (const h of huruf) {
      const d = simpangan(h.x)
      const y = h.atas ? Math.min(0, d) : Math.max(0, d)
      h.el.style.transform = Math.abs(y) < 0.2 ? '' : `translateY(${(y * 0.7).toFixed(1)}px)`
    }
  },
  saatStatus: ({ id }) => tulisStatus(id),
})

function tulisStatus(id) {
  const el = $(`[data-status="${id}"]`)
  const kalimat = isi.t.mainan[id][1](...mainan[id].nilai())
  if (el && el.textContent !== kalimat) el.textContent = kalimat
}

function ukurHuruf() {
  huruf = [...document.querySelectorAll('[data-huruf]')].map((el) => {
    el.style.transform = ''
    const r = el.getBoundingClientRect()
    return { el, x: r.left + r.width / 2, atas: el.dataset.huruf === '0' }
  })
}

function tampilkan() {
  isi = isiBahasa(bahasa)
  akar.lang = bahasa
  document.title = isi.t.judulHalaman
  $('meta[name=description]').content = isi.t.deskripsi
  $('#halaman').innerHTML = halaman(isi)
  isi.proyek.forEach(({ id }) => tulisStatus(id))
  tombolKeadaan()
  garis.bacaWarna()
  garis.pasang([
    { jenis: 'pembuka', el: $('#atas') },
    ...isi.proyek.map(({ id }) => ({ jenis: 'mainan', id, el: document.getElementById(id), panggung: $('#panggung'), wadah: $('.jalan'), mainan: mainan[id] })),
    { jenis: 'tentang', el: $('#tentang') },
    { jenis: 'mainan', id: 'pesawat', el: $('#kontak'), panggung: $('#panggung-kontak'), mainan: mainan.pesawat, wadah: $('#kontak'), ujung: true },
  ])
  ukurHuruf()
}

function tombolKeadaan() {
  const { t } = isi
  akar.dataset.gerak = diam ? 'diam' : 'hidup'
  const beri = (nama, teks) => {
    const el = $(`[data-aksi=${nama}]`)
    el.setAttribute('aria-label', teks)
    el.title = teks
  }
  beri('gerak', diam ? t.gerakHidup : t.gerakMati)
}

// Penampil gambar
const penampil = $('#penampil')
let buka = null // { gambar, i }
function gantiGambar(geser) {
  const { gambar } = buka
  buka.i = (buka.i + geser + gambar.length) % gambar.length
  const g = gambar[buka.i]
  const img = $('img', penampil)
  img.src = g.src
  img.alt = g.alt
  img.width = g.w
  img.height = g.h
  $('p', penampil).textContent = [g.alt + '.', isi.t.catatanGambar].join(' ').trim()
}
function bukaGambar(id, i) {
  buka = { gambar: isi.proyek.find((p) => p.id === id).gambar, i }
  for (const [nama, kunci] of [['tutup', 'tutup'], ['sebelum', 'sebelum'], ['sesudah', 'sesudah']]) {
    $(`[data-aksi=${nama}]`, penampil).setAttribute('aria-label', isi.t[kunci])
  }
  gantiGambar(0)
  penampil.showModal()
}
penampil.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') gantiGambar(-1)
  if (e.key === 'ArrowRight') gantiGambar(1)
})

const aksi = {
  bahasa() {
    // Tetap di bagian yang sama setelah teksnya berganti.
    const bagian = [...document.querySelectorAll('[data-bagian]')].filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.5).at(-1)
    const jarak = bagian?.getBoundingClientRect().top
    bahasa = bahasa === 'id' ? 'en' : 'id'
    simpan.tulis('bahasa', bahasa)
    tampilkan()
    if (bagian) scrollBy({ top: document.getElementById(bagian.id).getBoundingClientRect().top - jarak, behavior: 'instant' })
    $('[data-aksi=bahasa]').focus({ preventScroll: true })
  },
  gerak() {
    diam = !diam
    tombolKeadaan()
  },
  petik: () => garis.petik(0.3, 70),
  mainkan({ dataset: { id } }) {
    garis.jalankan(mainan[id])
    tulisStatus(id)
  },
  gambar: (el) => bukaGambar(el.dataset.id, Number(el.dataset.i)),
  tutup: () => penampil.close(),
  sebelum: () => gantiGambar(-1),
  sesudah: () => gantiGambar(1),
}
document.addEventListener('click', (e) => {
  if (e.target === penampil) return penampil.close()
  const el = e.target.closest('[data-aksi]')
  if (el) aksi[el.dataset.aksi](el)
})
kurangiGerak.addEventListener('change', (e) => {
  diam = e.matches
  tombolKeadaan()
})

tampilkan()
addEventListener('resize', ukurHuruf)
document.fonts.ready.then(ukurHuruf)
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
setTimeout(() => garis.petik(0.62, 60), 950)
