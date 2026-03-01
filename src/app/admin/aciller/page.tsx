"use client";
import { useEffect, useState } from "react";

export default function AdminAciller() {
  const [list, setList] = useState<any[]>([]);
  const [msg, setMsg] = useState("");

  async function load() {
    setMsg("");
    const res = await fetch("/api/admin/emergency");
    const data = await res.json();
    if (!res.ok) { setMsg(data?.error || "Hata"); return; }
    setList(data);
  }

  useEffect(() => { load().catch(()=>{}); }, []);

  return (
    <div className="grid" style={{ maxWidth: 980 }}>
      <h1>Acil Bildirimler</h1>
      {msg ? <div style={{ color:"crimson" }}>{msg}</div> : null}

      <div className="muted" style={{ fontSize: 12 }}>
        Öncelik: Yardım lazım (NEED_HELP) üstte listelenir.
      </div>

      <div className="grid">
        {list.map((r) => (
          <div key={r.id} className="card">
            <div style={{ display:"flex", justifyContent:"space-between", gap:10, flexWrap:"wrap" }}>
              <b>{r.user?.name} <span className="badge">{r.status}</span></b>
              <span className="muted" style={{ fontSize: 12 }}>{new Date(r.createdAt).toLocaleString("tr-TR")}</span>
            </div>
            <div className="muted" style={{ marginTop: 6, fontSize: 12 }}>
              {r.user?.neighborhood?.name || "Mahalle yok"} • {r.user?.phone}
            </div>
            {r.note ? <div style={{ marginTop: 8, whiteSpace:"pre-wrap" }}>{r.note}</div> : null}
            {r.lat && r.lng ? (
              <div className="muted" style={{ marginTop: 8, fontSize: 12 }}>
                Konum: {r.lat.toFixed(5)}, {r.lng.toFixed(5)}
              </div>
            ) : null}
          </div>
        ))}
        {list.length === 0 ? <div className="card">Henüz bildirim yok.</div> : null}
      </div>
    </div>
  );
}
