const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const PORT = 3000;

const dosen = [
  { nama: "Sinta Soleha", bidang: "Jaringan Komputer", email: "sinta@kampus.ac.id" },
  { nama: "Asyifah Lurianty", bidang: "Pemrograman", email: "asyifah@kampus.ac.id" },
  { nama: "Annida Rahma", bidang: "Basis Data", email: "annida@kampus.ac.id" }
];
const berita = [
  { judul: "Seminar Nasional IT", tanggal: "2026-12-01", isi: "Seminar tentang AI dan Jaringan." },
  { judul: "Lomba Web Design", tanggal: "2026-12-05", isi: "Lomba untuk mahasiswa TRKJ." },
  { judul: "Yudisium Periode Desember", tanggal: "2026-12-10", isi: "Yudisium di Aula." }
];
const karir = [
  { posisi: "IT Support", perusahaan: "PT Teknologi Jaya", lokasi: "Sorong", batas: "2026-12-31" },
  { posisi: "Web Developer", perusahaan: "PT Kreatif Digital", lokasi: "Manokwari", batas: "2026-12-20" },
  { posisi: "Network Engineer", perusahaan: "PT Jaringan Nusantara", lokasi: "Jayapura", batas: "2027-01-15" }
];
const pedoman = { isi: "Bimbingan minimal 8 kali, proposal max 30 halaman." };
const yudisium = { jadwal: "20 Desember 2026", info: "Pakaian hitam putih, bawa KTM." };

let pendaftaran = [];

app.get('/api/profil', (req,res)=>res.json({ prodi:"TRKJ", deskripsi:"Teknologi Rekayasa Komputer Jaringan" }));
app.get('/api/dosen', (req,res)=>res.json(dosen));
app.get('/api/berita', (req,res)=>res.json(berita));
app.get('/api/karir', (req,res)=>res.json(karir));
app.get('/api/pedoman', (req,res)=>res.json(pedoman));
app.get('/api/yudisium', (req,res)=>res.json(yudisium));

app.post('/api/pendaftaran/proposal', (req,res)=>{
  pendaftaran.push({ jenis:'proposal', ...req.body });
  res.json({ message:"Pendaftaran proposal berhasil!" });
});
app.post('/api/pendaftaran/sidang-akhir', (req,res)=>{
  pendaftaran.push({ jenis:'sidang-akhir', ...req.body });
  res.json({ message:"Pendaftaran sidang akhir berhasil!" });
});
app.post('/api/pendaftaran/sidang-tutup', (req,res)=>{
  pendaftaran.push({ jenis:'sidang-tutup', ...req.body });
  res.json({ message:"Pendaftaran sidang tutup berhasil!" });
});

app.listen(PORT, ()=>console.log(`Backend jalan di http://localhost:${PORT}`));