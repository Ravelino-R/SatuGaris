// Alat gambar untuk isian mainan. Semua ukuran memakai satuan mainan (-1 sampai 1).
export function buatKuas(ctx, warna) {
  const isi = (w, alfa = 1) => {
    if (alfa <= 0) return
    ctx.globalAlpha = Math.min(1, alfa)
    ctx.fillStyle = w
    ctx.fill()
    ctx.globalAlpha = 1
  }
  const lintasan = (titik) => {
    ctx.beginPath()
    titik.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  }
  const coret = (w, tebal) => {
    ctx.strokeStyle = w
    ctx.lineWidth = tebal
    ctx.lineCap = ctx.lineJoin = 'round'
    ctx.stroke()
  }
  return {
    warna,
    kotak(x, y, l, t, w, r = 0, alfa) {
      ctx.beginPath()
      ctx.roundRect(x, y, l, t, r)
      isi(w, alfa)
    },
    bulat(x, y, r, w, alfa) {
      this.elips(x, y, r, r, w, alfa)
    },
    elips(x, y, rx, ry, w, alfa) {
      if (rx <= 0 || ry <= 0) return
      ctx.beginPath()
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
      isi(w, alfa)
    },
    bidang(titik, w, alfa) {
      lintasan(titik)
      isi(w, alfa)
    },
    lintas(titik, w, tebal) {
      lintasan(titik)
      ctx.closePath()
      coret(w, tebal)
    },
    ruas(a, b, w, tebal) {
      lintasan([a, b])
      coret(w, tebal)
    },
    teks(isiTeks, x, y, ukuran, w, alfa = 1) {
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(ukuran / 100, ukuran / 100) // huruf di bawah 1px tidak digambar dengan benar
      ctx.font = `700 100px ${warna.huruf}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.globalAlpha = Math.min(1, alfa)
      ctx.fillStyle = w
      ctx.fillText(isiTeks, 0, 5)
      ctx.restore()
    },
    dalam(x, y, putar, gambar) {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(putar)
      gambar()
      ctx.restore()
    },
    potong(x, y, l, t, r, gambar) {
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(x, y, l, t, r)
      ctx.clip()
      gambar()
      ctx.restore()
    },
  }
}
