export default function AdminHome() {
  return (
    <div className="grid" style={{ maxWidth: 900 }}>
      <h1>Admin Panel</h1>

      <div className="card">
        <div style={{ display:"grid", gap: 8 }}>
          <a href="/admin/acil-mod">Acil Mod Yönetimi</a>
          <a href="/admin/aciller">Acil Bildirimler</a>
          <a href="/admin/gonulluler">Gönüllüler</a>
          <a href="/admin/yoklama">Yoklama</a>
          <a href="/admin/icerik">Duyuru / Metin / Haber</a>
        </div>
      </div>
    </div>
  );
}
