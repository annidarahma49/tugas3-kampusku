import { useState, useEffect } from 'react'

function App() {
  const [dosen, setDosen] = useState([])
  const [berita, setBerita] = useState([])
  const [karir, setKarir] = useState([])
  const [loading, setLoading] = useState(true)
  const [pesan, setPesan] = useState('')
  const [cari, setCari] = useState('')
  const [form, setForm] = useState({ nama: '', nim: '', judul: '', pembimbing: '', ringkasan: '', tanggal: '', file: '', nilai: '', bebasPustaka: '' })
  const [menu, setMenu] = useState('beranda')

  useEffect(() => {
    async function ambilData() {
      try {
        const d = await fetch('http://localhost:3000/api/dosen').then(r => r.json())
        const b = await fetch('http://localhost:3000/api/berita').then(r => r.json())
        const k = await fetch('http://localhost:3000/api/karir').then(r => r.json())
        setDosen(d); setBerita(b); setKarir(k)
      } catch { setPesan('Gagal mengambil data dari backend') }
      setLoading(false)
    }
    ambilData()
  }, [])

  const kirimForm = async (jenis) => {
    try {
      const res = await fetch(`http://localhost:3000/api/pendaftaran/${jenis}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      setPesan(data.message)
    } catch { setPesan('Gagal mengirim') }
  }

  const karirFilter = karir.filter(item =>
    item.posisi.toLowerCase().includes(cari.toLowerCase()) ||
    item.perusahaan.toLowerCase().includes(cari.toLowerCase())
  )

  const inputStyle = { width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginBottom: 10, fontSize: 14 }
  const cardStyle = { background: 'white', padding: 20, borderRadius: 16, boxShadow: '0 4px 15px rgba(0,0,0,0.08)', marginBottom: 15 }

  if (loading) return <div style={{ textAlign: 'center', marginTop: 100 }}>✨ Memuat... ✨</div>

  return (
    <div>
      <div style={{ background: 'linear-gradient(90deg,#4f46e5,#7c3aed)', padding: '20px 30px', color: 'white' }}>
        <h1>🎓 KampusKu</h1>
        <p style={{ fontSize: 13, opacity: 0.9 }}>Sistem Informasi Tugas Akhir - TRKJ</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 15 }}>
          {['beranda','dosen','berita','karir','proposal','sidang-akhir','sidang-tutup'].map(m => (
            <button key={m} onClick={() => setMenu(m)} style={{ background: menu===m ? '#4f46e5' : 'white', color: menu===m ? 'white' : '#4f46e5', border: 'none', padding: '10px 18px', borderRadius: 20, cursor: 'pointer', fontWeight: 'bold' }}>
              {m==='beranda'?'🏠 Beranda':m==='dosen'?'👩‍🏫 Dosen':m==='berita'?'📰 Berita':m==='karir'?'💼 Karir':m==='proposal'?'📄 Proposal':m==='sidang-akhir'?'🎤 Sidang Akhir':'🏆 Sidang Tutup'}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: '25px auto', padding: '0 20px' }}>
        {pesan && <div style={{ background: '#dcfce7', padding: 14, borderRadius: 12, marginBottom: 15, fontWeight: 'bold' }}>✅ {pesan}</div>}

        {menu==='beranda' && <div style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)', color: 'white', padding: 30, borderRadius: 20, textAlign: 'center' }}><h2>Selamat Datang di KampusKu ✨</h2><p style={{ marginTop: 10 }}>Portal Tugas Akhir, Berita & Karir - TRKJ</p><p style={{ marginTop: 15 }}>👩‍🎓 Tim: Sinta Soleha • Asyifah Lurianty • Annida Rahma</p></div>}
        {menu==='dosen' && dosen.map((d,i)=><div key={i} style={cardStyle}><b>👩‍🏫 {d.nama}</b><p>{d.bidang} • {d.email}</p></div>)}
        {menu==='berita' && berita.map((b,i)=><div key={i} style={cardStyle}><b>{b.judul}</b><p>{b.tanggal} - {b.isi}</p></div>)}
        {menu==='karir' && <div><input placeholder="🔍 Cari posisi / perusahaan..." value={cari} onChange={e=>setCari(e.target.value)} style={inputStyle} />{karirFilter.map((k,i)=><div key={i} style={cardStyle}><b>💼 {k.posisi}</b><p>{k.perusahaan} • {k.lokasi} • Batas: {k.batas}</p></div>)}</div>}

        {menu==='proposal' && (
          <div style={cardStyle}>
            <h3>📄 Form Pendaftaran Proposal</h3><p style={{ color: '#64748b', fontSize: 13, marginBottom: 12 }}>Ajukan judul Tugas Akhir dan pilih dosen pembimbing.</p>
            <input placeholder="Nama Lengkap" value={form.nama} onChange={e=>setForm({...form,nama:e.target.value})} style={inputStyle} />
            <input placeholder="NIM" value={form.nim} onChange={e=>setForm({...form,nim:e.target.value})} style={inputStyle} />
            <input placeholder="Judul Tugas Akhir" value={form.judul} onChange={e=>setForm({...form,judul:e.target.value})} style={inputStyle} />
            <input placeholder="Dosen Pembimbing" value={form.pembimbing} onChange={e=>setForm({...form,pembimbing:e.target.value})} style={inputStyle} />
            <input placeholder="Ringkasan / Latar Belakang Singkat" value={form.ringkasan} onChange={e=>setForm({...form,ringkasan:e.target.value})} style={inputStyle} />
            <button onClick={()=>kirimForm('proposal')} style={{ width: '100%', background: '#4f46e5', color: 'white', border: 'none', padding: 13, borderRadius: 10, fontWeight: 'bold' }}>Kirim Proposal 🚀</button>
          </div>
        )}

        {menu==='sidang-akhir' && (
          <div style={cardStyle}>
            <h3>🎤 Form Pendaftaran Sidang Akhir</h3><p style={{ color: '#64748b', fontSize: 13, marginBottom: 12 }}>Daftar untuk presentasi hasil TA di depan penguji.</p>
            <input placeholder="Nama Lengkap" value={form.nama} onChange={e=>setForm({...form,nama:e.target.value})} style={inputStyle} />
            <input placeholder="NIM" value={form.nim} onChange={e=>setForm({...form,nim:e.target.value})} style={inputStyle} />
            <input placeholder="Judul Tugas Akhir" value={form.judul} onChange={e=>setForm({...form,judul:e.target.value})} style={inputStyle} />
            <input placeholder="Tanggal Sidang yang Diinginkan" value={form.tanggal} onChange={e=>setForm({...form,tanggal:e.target.value})} style={inputStyle} />
            <input placeholder="Link / Nama File Laporan TA" value={form.file} onChange={e=>setForm({...form,file:e.target.value})} style={inputStyle} />
            <button onClick={()=>kirimForm('sidang-akhir')} style={{ width: '100%', background: '#4f46e5', color: 'white', border: 'none', padding: 13, borderRadius: 10, fontWeight: 'bold' }}>Daftar Sidang Akhir 🎤</button>
          </div>
        )}

        {menu==='sidang-tutup' && (
          <div style={cardStyle}>
            <h3>🏆 Form Pendaftaran Sidang Tutup</h3><p style={{ color: '#64748b', fontSize: 13, marginBottom: 12 }}>Daftar sidang tutup / yudisium setelah lulus sidang akhir.</p>
            <input placeholder="Nama Lengkap" value={form.nama} onChange={e=>setForm({...form,nama:e.target.value})} style={inputStyle} />
            <input placeholder="NIM" value={form.nim} onChange={e=>setForm({...form,nim:e.target.value})} style={inputStyle} />
            <input placeholder="Judul Tugas Akhir" value={form.judul} onChange={e=>setForm({...form,judul:e.target.value})} style={inputStyle} />
            <input placeholder="Nilai Sidang Akhir (misal: A / 85)" value={form.nilai} onChange={e=>setForm({...form,nilai:e.target.value})} style={inputStyle} />
            <input placeholder="Bukti Bebas Pustaka (Sudah / Belum)" value={form.bebasPustaka} onChange={e=>setForm({...form,bebasPustaka:e.target.value})} style={inputStyle} />
            <button onClick={()=>kirimForm('sidang-tutup')} style={{ width: '100%', background: '#4f46e5', color: 'white', border: 'none', padding: 13, borderRadius: 10, fontWeight: 'bold' }}>Daftar Sidang Tutup 🏆</button>
          </div>
        )}
      </div>
      <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: 12, paddingBottom: 20 }}>© 2026 KampusKu | Oleh: Sinta Soleha, Asyifah Lurianty, Annida Rahma</p>
    </div>
  )
}
export default App