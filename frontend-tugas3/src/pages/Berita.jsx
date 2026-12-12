import { useEffect, useState } from "react"
export default function Berita() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    fetch("http://localhost:5000/api/berita")
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])
  if (loading) return <div className="loading">⏳ Memuat...</div>
  return (
    <div>
      <h2 className="section-title">📰 Berita Kampus</h2>
      <p className="subtitle">Info terbaru seputar kampus</p>
      <div className="grid">
        {data.map(d => (
          <div className="card" key={d.id}>
            <span className="badge yellow">{d.kategori}</span>
            <h3 style={{ marginTop: 10 }}>{d.judul}</h3>
            <p>{d.isi}</p>
            <p style={{ marginTop: 10, fontSize: 12 }}>📅 {d.tanggal}</p>
          </div>
        ))}
      </div>
    </div>
  )
}