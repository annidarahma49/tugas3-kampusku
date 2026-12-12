import { useState } from "react"
export default function Pendaftaran() {
  const [nama, setNama] = useState("")
  const [nim, setNim] = useState("")
  const [judul, setJudul] = useState("")
  const [jenis, setJenis] = useState("proposal")
  const [pesan, setPesan] = useState("")
  const [error, setError] = useState("")
  async function kirim(e) {
    e.preventDefault()
    setPesan(""); setError("")
    try {
      const res = await fetch(`http://localhost:5000/api/pendaftaran/${jenis}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama, nim, judul })
      })
      const data = await res.json()
      setPesan(data.message)
      setNama(""); setNim(""); setJudul("")
    } catch {
      setError("Gagal mengirim! Pastikan backend sudah jalan di port 5000.")
    }
  }
  return (
    <div>
      <h2 className="section-title" style={{ textAlign: "center" }}>📝 Form Pendaftaran</h2>
      <p className="subtitle" style={{ textAlign: "center" }}>Daftar Proposal, Sidang Akhir, atau Sidang Tutup</p>
      <form className="form-card" onSubmit={kirim}>
        <label>Jenis Pendaftaran</label>
        <select value={jenis} onChange={e => setJenis(e.target.value)}>
          <option value="proposal">Proposal</option>
          <option value="sidang-akhir">Sidang Akhir</option>
          <option value="sidang-tutup">Sidang Tutup</option>
        </select>
        <label>Nama Lengkap</label>
        <input placeholder="Contoh: Annida Rahma" value={nama} onChange={e => setNama(e.target.value)} required />
        <label>NIM</label>
        <input placeholder="Contoh: 230101001" value={nim} onChange={e => setNim(e.target.value)} required />
        <label>Judul Skripsi / Tugas Akhir</label>
        <textarea placeholder="Tulis judulmu di sini..." value={judul} onChange={e => setJudul(e.target.value)} rows={3} required />
        <button className="btn" type="submit">Kirim Pendaftaran 🚀</button>
        {pesan && <div className="success">✅ {pesan}</div>}
        {error && <div className="error">❌ {error}</div>}
      </form>
    </div>
  )
}