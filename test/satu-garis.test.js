import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import id from '../src/isi/id.js'
import en from '../src/isi/en.js'
import { teks } from '../src/teks.js'
import { pilihBahasa } from '../src/bahasa.js'
import { bagiRata } from '../src/jalur.js'
import { buatSenar } from '../src/senar.js'
import { mainan } from '../src/mainan/index.js'

// Bentuk isi tanpa teksnya: kunci, jumlah, dan nilai yang memang harus sama di dua bahasa.
const bentuk = (v, kunci) => {
  if (Array.isArray(v)) return v.map((x) => bentuk(x))
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, bentuk(v[k], k)]))
  return ['id', 'src', 'href', 'w', 'h'].includes(kunci) ? v : typeof v
}

test('isi dan teks antarmuka lengkap di dua bahasa', () => {
  assert.deepEqual(bentuk(en), bentuk(id))
  assert.deepEqual(bentuk(teks.en), { ...bentuk(teks.id) })
})

test('semua gambar dan CV ada', () => {
  for (const p of id.proyek) for (const g of p.gambar) assert.ok(existsSync(`public/${g.src}`), g.src)
  assert.ok(existsSync('public/Ravelino_Radissey_CV.pdf'))
})

test('tiap proyek punya mainan dan teksnya', () => {
  for (const { id: i } of id.proyek) {
    assert.ok(mainan[i], i)
    assert.ok(teks.id.mainan[i], i)
  }
})

test('bahasa: alamat, lalu pilihan tersimpan, lalu browser', () => {
  assert.equal(pilihBahasa('?lang=en', 'id', ['id']), 'en')
  assert.equal(pilihBahasa('?lang=xx', 'id', ['en']), 'id')
  assert.equal(pilihBahasa('', null, ['en-US', 'id-ID']), 'id')
  assert.equal(pilihBahasa('', 'rusak', ['fr']), 'en')
})

test('titik dibagi rata dan ujungnya tetap', () => {
  const p = bagiRata([[0, 0], [3, 0], [3, 0], [3, 1]], 9)
  assert.deepEqual([...p.slice(0, 2), ...p.slice(-2)], [0, 0, 3, 1])
  for (let i = 1; i < 9; i++) assert.ok(Math.abs(Math.hypot(p[i * 2] - p[i * 2 - 2], p[i * 2 + 1] - p[i * 2 - 1]) - 0.5) < 1e-5)
})

test('senar yang dipetik bergetar lalu diam, ujungnya terikat', () => {
  const s = buatSenar()
  s.petik(0.3, 50)
  assert.ok(s.simpangan(0.3) > 40)
  assert.equal(s.simpangan(0), 0)
  assert.equal(s.simpangan(1), 0)
  for (let i = 0; i < 60 * 12; i++) s.langkah(1 / 60)
  assert.ok(Math.abs(s.simpangan(0.3)) < 0.1)
})

test('kok bisa dipukul bolak-balik selama belum jatuh', () => {
  const m = mainan.lapang({ diam: () => false })
  for (let i = 0; i < 3; i++) {
    m.aksi()
    for (let k = 0; k < 57; k++) m.langkah(1 / 60)
  }
  assert.deepEqual(m.nilai(), [3, 3])
  for (let k = 0; k < 120; k++) m.langkah(1 / 60)
  m.aksi()
  assert.deepEqual(m.nilai(), [1, 3])
})

for (const diam of [false, true]) {
  test(`mainan tetap waras saat dimainkan sembarangan (diam: ${diam})`, () => {
    for (const [nama, buat] of Object.entries(mainan)) {
      const m = buat({ diam: () => diam })
      const awal = JSON.stringify(m.nilai())
      m.aksi()
      assert.notEqual(JSON.stringify(m.nilai()), awal, `${nama}: aksi tidak mengubah apa pun`)
      for (let i = 0; i < 900; i++) {
        const p = { x: Math.sin(i * 1.3), y: Math.cos(i * 0.7) }
        if (i % 7 === 0) m.tekan(p)
        if (i % 7 === 2) m.geser?.(p)
        if (i % 7 === 4) m.lepas?.(i % 2 === 0)
        if (i % 11 === 0) m.aksi()
        m.langkah(0.033, i % 3 ? p : null)
        const t = m.garis()
        assert.ok(t.length > 4)
        for (const [x, y] of t) assert.ok(Number.isFinite(x + y) && Math.abs(x) < 6 && Math.abs(y) < 6, `${nama}: titik ${x}, ${y}`)
      }
    }
  })
}
