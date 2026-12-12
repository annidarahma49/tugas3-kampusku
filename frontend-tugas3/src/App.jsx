import { useState } from "react"
import Dosen from "./pages/Dosen"
import Berita from "./pages/Berita"
import Karir from "./pages/Karir"
import Pedoman from "./pages/Pedoman"
import Yudisium from "./pages/Yudisium"
import Pendaftaran from "./pages/Pendaftaran"

export default function App() {
  const [menu, setMenu] = useState("beranda")
  return (
    <div>
      <div className="navbar">
        <h1>Kampus<span>Ku</span> 🎓</h1>
        <div className="menu">
          <button className={menu === "beranda" ? "active" : ""} onClick={() => setMenu("beranda")}>Beranda</button>
          <button className={menu === "dosen" ? "active" : ""} onClick={() => setMenu("dosen")}>Dosen</button>
          <button className={menu === "berita" ? "active" : ""} onClick={() => setMenu("berita")}>Berita</button>
          <button className={menu === "karir" ? "active" : ""} onClick={() => setMenu("karir")}>Karir</button>
          <button className={menu === "pedoman" ? "active" : ""} onClick={() => setMenu("pedoman")}>Pedoman</button>
          <button className={menu === "yudisium" ? "active" : ""} onClick={() => setMenu("yudisium")}>Yudisium</button>
          <button className={menu === "daftar" ? "active" : ""} onClick={() => setMenu("daftar")}>Daftar</button>
        </div>
      </div>
      <div className="container">
        {menu === "beranda" && (
          <div>
            <div className="hero">
              <h2>Selamat Datang di KampusKu 👋</h2>
              <p>Portal informasi kampus: dosen, berita, karir, pedoman, yudisium, dan pendaftaran sidang dalam satu tempat.</p>
              <div className="team-box">
                <p>👥 <b>Tim Pengembang:</b></p>
                <p>Sinta Soleha • Asyifa Lurianty • Annida Rahma</p>
              </div>
            </div>
            <Berita />
            <br /><Karir />
          </div>
        )}
        {menu === "dosen" && <Dosen />}
        {menu === "berita" && <Berita />}
        {menu === "karir" && <Karir />}
        {menu === "pedoman" && <Pedoman />}
        {menu === "yudisium" && <Yudisium />}
        {menu === "daftar" && <Pendaftaran />}
      </div>
      <div className="footer">© 2026 KampusKu - Oleh: Sinta Soleha, Asyifa Lurianty, Annida Rahma</div>
    </div>
  )
}