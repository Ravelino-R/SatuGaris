// Susunan HTML halaman dari isi satu bahasa.
const aman = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const daftar = (kata, dan) => (kata.length < 2 ? kata.join('') : `${kata.slice(0, -1).join(', ')} ${dan} ${kata.at(-1)}`)
const luar = (href) => (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '')
const tautan = (l, kelas) => `<a class="${kelas}" href="${aman(l.href)}"${luar(l.href)}>${aman(l.label)}</a>`

const ikon = {
  gerak: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="saat-hidup" d="M2.5 12c2.4-8 4.8-8 6.7 0s4.3 8 6.2 0 3.7-6 6.1 0"/><path class="saat-diam" d="M2.5 12h19"/></svg>',
}

const kepala = ({ t }) => `
<a class="lewati" href="#isi">${t.lewati}</a>
<header class="kepala">
  <nav aria-label="${t.menu}">
    <a href="#karya">${t.karya}</a><a href="#tentang">${t.tentang}</a><a href="#kontak">${t.kontak}</a>
  </nav>
  <div class="alat">
    <button type="button" data-aksi="bahasa" aria-label="${t.keBahasa}" title="${t.keBahasa}">${t.kodeBahasa}</button>
    <button type="button" data-aksi="gerak">${ikon.gerak}</button>
  </div>
</header>`

const pembuka = ({ t, profil }) => `
<section class="pembuka" id="atas" data-bagian>
  <h1>
    <span class="sr">${aman(profil.nama.join(' '))}</span>
    ${profil.nama.map((kata, i) => `<span class="kata" aria-hidden="true">${[...kata].map((h) => `<span data-huruf="${i}">${h}</span>`).join('')}</span>`).join('<span class="senar" data-senar aria-hidden="true"></span>')}
  </h1>
  <div class="sapa">
    <p>${aman(profil.pembuka)}</p>
    <div class="tombol-baris">
      <a class="utama" href="#karya">${t.lihatKarya}</a>
      <a class="teks" href="Ravelino_Radissey_CV.pdf" download>${t.unduhCv}</a>
      <button type="button" class="teks" data-aksi="petik">${t.petik}</button>
    </div>
  </div>
</section>`

const kartuProyek = ({ t }) => (p) => {
  const [coba, ...lain] = p.tautan
  return `
<article class="proyek" id="${p.id}" data-bagian>
  <h3>${aman(p.judul)}</h3>
  <p class="ringkas">${aman(p.ringkas)}</p>
  <div class="mainkan">
    <button type="button" class="garisan" data-aksi="mainkan" data-id="${p.id}">${t.mainan[p.id][0]}</button>
    <p role="status" data-status="${p.id}"></p>
  </div>
  <p>${aman(p.uraian)}</p>
  ${coba ? `<div class="tombol-baris">${tautan(coba, lain.length ? 'utama' : 'teks')}${lain.map((l) => tautan(l, 'teks')).join('')}</div>` : ''}
  <div class="gambar">${p.gambar.map((g, i) => `
    <button type="button" data-aksi="gambar" data-id="${p.id}" data-i="${i}" aria-label="${aman(`${t.lihatGambar} ${g.alt}`)}">
      <img src="${g.src}" alt="" width="${g.w}" height="${g.h}" loading="lazy" decoding="async">
    </button>`).join('')}
  </div>
  <details>
    <summary>${t.rincian}</summary>
    <ul>${p.fitur.map((f) => `<li>${aman(f)}</li>`).join('')}</ul>
    <p>${t.dibuat} ${aman(daftar(p.teknologi, t.dan))}.</p>
    <p class="catatan">${aman(p.catatan)}</p>
  </details>
</article>`
}

const karya = (isi) => `
<section class="karya" id="karya">
  <div class="indeks">
    <h2>${isi.t.daftar}</h2>
    <ul>${isi.proyek.map((p) => `<li><a href="#${p.id}">${aman(p.judul)}</a></li>`).join('')}</ul>
  </div>
  <section class="jalan" aria-label="${isi.t.karya}">
    <div class="tempel"><div class="panggung" id="panggung" aria-hidden="true"></div></div>
    <div class="cerita">${isi.proyek.map(kartuProyek(isi)).join('')}</div>
  </section>
</section>`

const riwayat = (r) => `
<li>
  <h4>${aman(r.nama)}</h4>
  <p class="waktu">${aman(r.tempat)}<br>${aman(r.waktu)}</p>
  <p>${aman(r.isi)}</p>
</li>`

const tentang = ({ t, tentang: s }) => `
<section class="tentang" id="tentang" data-bagian>
  <div class="diri">
    <h2>${aman(s.judul)}</h2>
    <p class="ringkas">${aman(s.ringkas)}</p>
    <p>${aman(s.uraian)}</p>
    <div class="tombol-baris">
      <a class="utama" href="Ravelino_Radissey_CV.pdf" download>${t.unduhCv}</a>
      ${tautan(s.tautan[0], 'teks')}
    </div>
    <h3>${t.keahlian}</h3>
    <dl>${s.keahlian.map((k) => `<div><dt>${aman(k.nama)}</dt><dd>${aman(k.isi)}</dd></div>`).join('')}</dl>
  </div>
  <div class="masa">
    <span class="senar-tegak" data-senar aria-hidden="true"></span>
    <h3>${t.pengalaman}</h3>
    <ol>${s.pengalaman.map(riwayat).join('')}</ol>
    <h3>${t.pendidikan}</h3>
    <ol>${s.pendidikan.map(riwayat).join('')}</ol>
  </div>
</section>`

const kontak = ({ t, kontak: k }) => `
<footer class="kontak" id="kontak" data-bagian>
  <div class="pesan">
    <h2>${aman(k.ringkas)}</h2>
    <p>${aman(k.uraian)}</p>
    <ul>${k.tautan.map((l) => `<li><span>${aman(l.label)}</span> <a href="${aman(l.href)}"${luar(l.href)}>${aman(l.nilai)}</a></li>`).join('')}</ul>
    <div class="tombol-baris">
      <button type="button" class="garisan" data-aksi="mainkan" data-id="pesawat">${t.mainan.pesawat[0]}</button>
      <a class="teks" href="${t.alamat3d}" target="_blank" rel="noopener">${t.versi3d}</a>
    </div>
  </div>
  <div class="panggung" id="panggung-kontak" aria-hidden="true"></div>
</footer>`

export const halaman = (isi) => `${kepala(isi)}<main id="isi">${pembuka(isi)}${karya(isi)}${tentang(isi)}</main>${kontak(isi)}`
