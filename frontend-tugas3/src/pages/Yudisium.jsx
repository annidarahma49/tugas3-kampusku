import { useEffect, useState } from "react"
export default function Yudisium() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    fetch("http://localhost:5000/api/yudisium")
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])
  if (loading) return <div className="loading">⏳ Memuat...</div>
  return (
    <div>
      <h2 className="section-title">🎓 Yudisium</h2>
      <p className="subtitle">Daftar mahasiswa yang dinyatakan lulus</p>
      <div className="grid">
        {data.map(d => (
          <div className="card" key={d.id}>
            <div className="avatar">🎓</div>
            <h3>{d.nama}</h3>
            <p>NIM: {d.nim}</p>
            <p>Prodi: {d.prodi}</p>
            <p>IPK: {d.ipk}</p>
            <span className="badge green">✅ {d.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}