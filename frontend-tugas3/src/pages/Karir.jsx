import { useEffect, useState } from "react"
export default function Karir() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [cari, setCari] = useState("")
  useEffect(() => {
    fetch("http://localhost:5000/api/karir")
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])
  if (loading) return <div className="loading">⏳ Memuat...</div>
  const hasil = data.filter(d =>
    d.posisi.toLowerCase().includes(cari.toLowerCase()) ||
    d.perusahaan.toLowerCase().includes(cari.toLowerCase()) ||
    d.lokasi.toLowerCase().includes(cari.toLowerCase())
  )
  return (
    <div>
      <h2 className="section-title">💼 Lowongan Karir</h2>
      <p className="subtitle">Cari karir impianmu di sini</p>
      <input className="search-box" placeholder="🔍 Cari posisi, perusahaan, atau kota..." value={cari} onChange={e => setCari(e.target.value)} />
      {hasil.length === 0 ? <p className="empty">Tidak ada lowongan yang cocok dengan "{cari}"</p> : (
        <div className="grid">
          {hasil.map(d => (
            <div className="card" key={d.id}>
              <h3>{d.posisi}</h3>
              <p>🏢 {d.perusahaan}</p>
              <p>📍 {d.lokasi} • 💰 {d.gaji}</p>
              <span className="badge green">{d.tipe}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}