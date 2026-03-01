async function getSettings() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/settings`, { cache: "no-store" });
  if (!res.ok) return { announcement: "", emergencyMode: false, emergencyMessage: "", emergencyUpdatedAt: null };
  return res.json();
}
async function getNeighborhoods() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/neighborhoods`, { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}
async function getStats() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/stats`, { cache: "no-store" });
  if (!res.ok) return { totalUsers: 0, completedUsers: 0, activeUsers: 0 };
  return res.json();
}

export default async function Home() {
  const [settings, neighborhoods, stats] = await Promise.all([getSettings(), getNeighborhoods(), getStats()]);
  const announcement = (settings?.announcement || "").trim();

  return (
    <div className="grid">
      {settings?.emergencyMode ? (
        <section className="card" style={{ borderColor: "#f2caca", background: "#fff5f5" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
            <b style={{ color: "#b42318" }}>🚨 ACİL MOD AKTİF</b>
            {settings?.emergencyUpdatedAt ? (
              <span className="muted" style={{ fontSize: 12 }}>
                Güncelleme: {new Date(settings.emergencyUpdatedAt).toLocaleString("tr-TR")}
              </span>
            ) : null}
          </div>
          {settings?.emergencyMessage ? <div style={{ whiteSpace: "pre-wrap", marginTop: 8 }}>{settings.emergencyMessage}</div> : null}
          <div style={{ marginTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a className="btn" style={{ borderColor: "#b42318", color: "#b42318" }} href="/acil">Acil Bildirim</a>
            <span className="muted" style={{ fontSize: 13 }}>WhatsApp duyuru + site içi bildirim.</span>
          </div>
        </section>
      ) : null}

      <section className="card">
        <div className="muted" style={{ fontSize: 12 }}>BANDEP • Bandırma Deprem Gönüllü Ağı</div>
        <h1 style={{ margin: "6px 0 8px", fontSize: 34, lineHeight: 1.1 }}>İlk 72 Saatte Mahallemiz Var</h1>
        <div style={{ maxWidth: 840 }}>
          BANDEP, Bandırma’da mahalle bazlı gönüllü ekipler oluşturarak deprem ve acil durumlarda hızlı ve organize hareket etmeyi amaçlar.
        </div>
        <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="btn" href="/kayit">Gönüllü Ol</a>
          <a className="btn secondary" href="/mahalleler">Mahalleleri Gör</a>
          <a className="btn secondary" href="/haberler">Haberler / Eğitim</a>
        </div>
        <div className="muted" style={{ marginTop: 10, fontSize: 13 }}>
          Bu platform <b>gönüllülük</b> esaslıdır. Veriler yalnızca organizasyon amacıyla kullanılır, amaç dışı paylaşılmaz. <a href="/gizlilik">Gizlilik & KVKK</a>
        </div>
      </section>

      {announcement ? (
        <section className="card">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
            <b>Duyuru</b>
            <span className="badge">Güncel</span>
          </div>
          <div style={{ marginTop: 8, whiteSpace: "pre-wrap" }}>{announcement}</div>
        </section>
      ) : null}

      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
        <div className="card"><div className="muted" style={{ fontSize: 12 }}>Toplam kayıt</div><div style={{ fontSize: 28, fontWeight: 900 }}>{stats.totalUsers}</div></div>
        <div className="card"><div className="muted" style={{ fontSize: 12 }}>Tamamlanan kayıt</div><div style={{ fontSize: 28, fontWeight: 900 }}>{stats.completedUsers}</div></div>
        <div className="card"><div className="muted" style={{ fontSize: 12 }}>Aktif gönüllü</div><div style={{ fontSize: 28, fontWeight: 900 }}>{stats.activeUsers}</div></div>
      </section>

      <section className="card">
        <h2 style={{ margin: 0 }}>Nasıl Çalışır?</h2>
        <div style={{ marginTop: 8, display: "grid", gap: 8 }}>
          <div><b>1) Kayıt ol</b> — Mahalleni ve temel bilgileri gir.</div>
          <div><b>2) Detayları tamamla</b> — Rolünü, aktiflik durumunu ve (opsiyonel) fotoğrafını ekle.</div>
          <div><b>3) Duyuruları takip et</b> — Eğitim/etkinlik haberleri ve acil yönlendirmeler.</div>
        </div>
        <div className="muted" style={{ marginTop: 10, fontSize: 12 }}>
          WhatsApp ana grup: başlangıçta admin duyuru modunda. Acilde protokol ile mesajlaşma açılabilir.
        </div>
      </section>

      <section className="card">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
          <h2 style={{ margin: 0 }}>Mahalleler</h2>
          <a className="muted" href="/mahalleler">Tümünü Gör →</a>
        </div>
        <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
          {neighborhoods.slice(0, 8).map((n: any) => (
            <div key={n.id} style={{ padding: 10, border: "1px solid #f0f0f0", borderRadius: 12, display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
              <b>{n.name}</b>
              <span className="muted" style={{ fontSize: 12 }}>{n.completed} kayıt • {n.active} aktif</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
