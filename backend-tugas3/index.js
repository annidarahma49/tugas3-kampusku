const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

// === DATA TUGAS 2 (GET) ===
const dosen = [
  { nama: 'Sinta Soleha', bidang: 'Rekayasa Perangkat Lunak', email: 'sinta@kampus.ac.id' },
  { nama: 'Asyifah Lurianty', bidang: 'Jaringan Komputer', email: 'asyifah@kampus.ac.id' },
  { nama: 'Annida Rahma', bidang: 'Basis Data', email: 'annida@kampus.ac.id' }
]

const berita = [
  { judul: 'Pendaftaran Proposal Dibuka', tanggal: '9 Des 2026', isi: 'Pendaftaran proposal Tugas Akhir periode Desember telah dibuka untuk mahasiswa TRKJ.' },
  { judul: 'Jadwal Sidang Akhir', tanggal: '10 Des 2026', isi: 'Sidang akhir akan dilaksanakan mulai minggu depan. Segera lengkapi berkas.' },
  { judul: 'Lowongan Magang Terbaru', tanggal: '11 Des 2026', isi: 'Ada 3 lowongan magang baru dari perusahaan mitra kampus. Cek di menu Karir.' }
]

const karir = [
  { posisi: 'Frontend Developer', perusahaan: 'PT Teknologi Nusantara', lokasi: 'Sorong', batas: '31 Des 2026' },
  { posisi: 'Backend Developer', perusahaan: 'PT Digital Papua', lokasi: 'Jayapura', batas: '5 Jan 2027' },
  { posisi: 'IT Support', perusahaan: 'PT Sorong Jaya', lokasi: 'Sorong', batas: '15 Jan 2027' }
]

// GET - Tugas 2
app.get('/api/dosen', (req, res) => res.json(dosen))
app.get('/api/berita', (req, res) => res.json(berita))
app.get('/api/karir', (req, res) => res.json(karir))

// === TUGAS 3: POST PENDAFTARAN ===
let pendaftaranProposal = []
let pendaftaranSidangAkhir = []
let pendaftaranSidangTutup = []

// 1. POST Proposal
app.post('/api/pendaftaran/proposal', (req, res) => {
  const data = req.body
  console.log('Proposal baru:', data)
  pendaftaranProposal.push(data)
  res.json({ message: 'Pendaftaran Proposal berhasil!' })
})

// 2. POST Sidang Akhir
app.post('/api/pendaftaran/sidang-akhir', (req, res) => {
  const data = req.body
  console.log('Sidang Akhir baru:', data)
  pendaftaranSidangAkhir.push(data)
  res.json({ message: 'Pendaftaran Sidang Akhir berhasil!' })
})

// 3. POST Sidang Tutup
app.post('/api/pendaftaran/sidang-tutup', (req, res) => {
  const data = req.body
  console.log('Sidang Tutup baru:', data)
  pendaftaranSidangTutup.push(data)
  res.json({ message: 'Pendaftaran Sidang Tutup berhasil!' })
})

// GET buat cek data yang masuk 
app.get('/api/pendaftaran/proposal', (req, res) => res.json(pendaftaranProposal))
app.get('/api/pendaftaran/sidang-akhir', (req, res) => res.json(pendaftaranSidangAkhir))
app.get('/api/pendaftaran/sidang-tutup', (req, res) => res.json(pendaftaranSidangTutup))

app.get('/', (req, res) => {
  res.send('Backend KampusKu jalan! Buka frontend di http://localhost:5173')
})

// === JALANKAN SERVER ===
const PORT = 3000
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`)
})