// Penyusun satu goresan tanpa putus. Koordinat mainan: x dan y dari -1 sampai 1, y ke bawah.
export class Jalur {
  titik = []

  // Tambah garis lurus lewat titik-titik [x, y].
  ke(...titik) {
    this.titik.push(...titik)
    return this
  }

  // Kurva Bezier kubik dari titik terakhir.
  kurva(a, b, c, langkah = 14) {
    const [x0, y0] = this.titik.at(-1)
    for (let i = 1; i <= langkah; i++) {
      const t = i / langkah
      const u = 1 - t
      const [p, q, r, s] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]
      this.titik.push([p * x0 + q * a[0] + r * b[0] + s * c[0], p * y0 + q * a[1] + r * b[1] + s * c[1]])
    }
    return this
  }

  // Busur lingkaran atau elips; sudut dalam radian, 0 = kanan, searah jarum jam.
  busur(x, y, r, dari, sampai, ry = r) {
    const langkah = Math.max(4, Math.ceil(Math.abs(sampai - dari) / 0.22))
    for (let i = 0; i <= langkah; i++) {
      const s = dari + ((sampai - dari) * i) / langkah
      this.titik.push([x + r * Math.cos(s), y + ry * Math.sin(s)])
    }
    return this
  }

  // Grafik fungsi y = f(x).
  grafik(dari, sampai, f, langkah = 40) {
    for (let i = 0; i <= langkah; i++) {
      const x = dari + ((sampai - dari) * i) / langkah
      this.titik.push([x, f(x)])
    }
    return this
  }
}

// Ambil `n` titik berjarak sama di sepanjang garis, ditulis ke `keluar` sebagai x, y berselang-seling.
export function bagiRata(titik, n, keluar = new Float32Array(n * 2)) {
  let panjang = 0
  for (let i = 1; i < titik.length; i++) panjang += jarak(titik[i - 1], titik[i])
  const ruas = panjang / (n - 1)
  let i = 1
  let lewat = 0 // panjang sampai titik[i - 1]
  for (let k = 0; k < n; k++) {
    const s = k * ruas
    while (i < titik.length - 1 && lewat + jarak(titik[i - 1], titik[i]) < s) {
      lewat += jarak(titik[i - 1], titik[i])
      i++
    }
    const d = jarak(titik[i - 1], titik[i])
    const t = d ? Math.min(1, (s - lewat) / d) : 0
    keluar[k * 2] = titik[i - 1][0] + (titik[i][0] - titik[i - 1][0]) * t
    keluar[k * 2 + 1] = titik[i - 1][1] + (titik[i][1] - titik[i - 1][1]) * t
  }
  return keluar
}

const jarak = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1])
