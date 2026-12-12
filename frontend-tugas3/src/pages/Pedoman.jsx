import { useEffect, useState } from "react"
export default function Pedoman() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    fetch("http://localhost:5000/api/pedoman")
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])
  if (loading) return <div className="loading">⏳ Memuat...</div>
  return (
    <div>
      <h2 className="section-title">📚 Pedoman Akademik</h2>
      <p className="subtitle">Download pedoman resmi kampus</p>
      <div className="grid">
        {data.map(d => (
          <div className="card" key={d.id}>
            <div className="avatar">📄</div>
            <h3>{d.judul}</h3>
            <p>{d.deskripsi}</p>
            <p style={{ marginTop: 8, fontSize: 12 }}>📎 {d.file} • {d.halaman}</p>
            <span className="badge">Download PDF</span>
          </div>
        ))}
      </div>
    </div>
  )
}