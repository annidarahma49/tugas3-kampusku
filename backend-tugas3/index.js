import express from "express"
import cors from "cors"
const app = express()
app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  setTimeout(next, 1000)
})

const dosen = [
  { id: 1, nama: "Farzan Irham Argani", nip: "198001011234", bidang: "Informatika", foto: "👨‍🏫" },
  { id: 2, nama: "Yuliana", nip: "198502021234", bidang: "Sistem Informasi", foto: "👩‍🏫" },
  { id: 3, nama: "Dhafin Arbani", nip: "197803031234", bidang: "Data Science", foto: "👨‍🏫" },
  { id: 4, nama: "Lusia Girek", nip: "199001041234", bidang: "Desain UI/UX", foto: "👩‍🏫" }
]

const berita = [
  { id: 1, judul: "Penerimaan Mahasiswa Baru 2026 Dibuka", tanggal: "10 Jan 2026", isi: "Pendaftaran gelombang pertama sudah dibuka. Daftarkan dirimu sekarang!", kategori: "Pengumuman" },
  { id: 2, judul: "Seminar Nasional Teknologi & AI", tanggal: "15 Feb 2026", isi: "Hadirkan pembicara dari industri teknologi ternama di Indonesia.", kategori: "Acara" },
  { id: 3, judul: "Mahasiswa Raih Juara Lomba Web Nasional", tanggal: "20 Feb 2026", isi: "Tim KampusKu berhasil meraih juara 1 lomba pengembangan web.", kategori: "Prestasi" }
]

const karir = [
  { id: 1, posisi: "Web Developer", perusahaan: "PT Teknologi Nusantara", lokasi: "Jakarta", gaji: "Rp 7 - 10 Jt", tipe: "Full Time" },
  { id: 2, posisi: "Data Analyst", perusahaan: "PT Data Jaya", lokasi: "Surabaya", gaji: "Rp 6 - 9 Jt", tipe: "Full Time" },
  { id: 3, posisi: "UI Designer", perusahaan: "PT Kreatif Indonesia", lokasi: "Bandung", gaji: "Rp 5 - 8 Jt", tipe: "Remote" },
  { id: 4, posisi: "Mobile Developer", perusahaan: "PT Aplikasi Bangsa", lokasi: "Yogyakarta", gaji: "Rp 7 - 11 Jt", tipe: "Hybrid" },
  { id: 5, posisi: "QA Engineer", perusahaan: "PT Solusi Digital", lokasi: "Jakarta", gaji: "Rp 6 - 8 Jt", tipe: "Full Time" }
]

const pedoman = [
  { id: 1, judul: "Pedoman Skripsi 2026", deskripsi: "Panduan lengkap penulisan skripsi mulai dari proposal sampai sidang.", file: "pedoman-skripsi.pdf", halaman: "120 Halaman" },
  { id: 2, judul: "Pedoman PKL / Magang", deskripsi: "Aturan, format laporan, dan penilaian PKL.", file: "pedoman-pkl.pdf", halaman: "45 Halaman" },
  { id: 3, judul: "Pedoman Akademik", deskripsi: "Kalender akademik, SKS, nilai, dan aturan kampus.", file: "pedoman-akademik.pdf", halaman: "80 Halaman" }
]

const yudisium = [
  { id: 1, nama: "Sri Sulfa", nim: "230101001", prodi: "Informatika", status: "Lulus", ipk: "3.85" },
  { id: 2, nama: "Muhammad Ibrahim", nim: "230101002", prodi: "Sistem Informasi", status: "Lulus", ipk: "3.72" },
  { id: 3, nama: "Muhammad Habib", nim: "230101003", prodi: "Informatika", status: "Lulus", ipk: "3.90" },
  { id: 4, nama: "Delima", nim: "230101004", prodi: "Sistem Informasi", status: "Lulus", ipk: "3.78" }
]

let proposal = []
let sidangAkhir = []
let sidangTutup = []

app.get("/api/dosen", (req, res) => res.json(dosen))
app.get("/api/berita", (req, res) => res.json(berita))
app.get("/api/karir", (req, res) => res.json(karir))
app.get("/api/pedoman", (req, res) => res.json(pedoman))
app.get("/api/yudisium", (req, res) => res.json(yudisium))

app.post("/api/pendaftaran/proposal", (req, res) => {
  proposal.push(req.body)
  res.json({ message: "Pendaftaran Proposal berhasil! Data kamu sudah tersimpan." })
})
app.post("/api/pendaftaran/sidang-akhir", (req, res) => {
  sidangAkhir.push(req.body)
  res.json({ message: "Pendaftaran Sidang Akhir berhasil! Data kamu sudah tersimpan." })
})
app.post("/api/pendaftaran/sidang-tutup", (req, res) => {
  sidangTutup.push(req.body)
  res.json({ message: "Pendaftaran Sidang Tutup berhasil! Data kamu sudah tersimpan." })
})

app.listen(5000, () => console.log("Backend jalan di port 5000"))