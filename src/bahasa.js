import id from './isi/id.js'
import en from './isi/en.js'
import { teks } from './teks.js'

const isi = { id, en }

export const isiBahasa = (bahasa) => ({ ...isi[bahasa], t: teks[bahasa] })

// Urutan: ?lang= di alamat, pilihan terakhir pengunjung, lalu bahasa browser.
export function pilihBahasa(search, tersimpan, bahasaBrowser) {
  for (const b of [new URLSearchParams(search).get('lang'), tersimpan]) if (b === 'id' || b === 'en') return b
  return bahasaBrowser.some((b) => /^(id|in)\b/i.test(b)) ? 'id' : 'en'
}
