import { useEffect, useState } from "react"
export default function Dosen() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    fetch("http://localhost:5000/api/dosen")
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])
  if (loading) return <div className="loading">⏳ Memuat...</div>
  return (
    <div>
      <h2 className="section-title">👨‍🏫 Data Dosen</h2>
      <p className="subtitle">Dosen pengajar aktif di KampusKu</p>
      <div className="grid">
        {data.map(d => (
          <div className="card" key={d.id}>
            <div className="avatar">{d.foto}</div>
            <h3>{d.nama}</h3>
            <p>NIP: {d.nip}</p>
            <span className="badge">{d.bidang}</span>
          </div>
        ))}
      </div>
    </div>
  )
}