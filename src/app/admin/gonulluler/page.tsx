"use client";
import { useEffect, useState } from "react";

export default function AdminGonulluler() {
  const [q, setQ] = useState("");
  const [list, setList] = useState<any[]>([]);
  const [msg, setMsg] = useState("");

  async function load() {
    setMsg("");
    const res = await fetch(`/api/admin/users?q=${encodeURIComponent(q)}`);
    const data = await res.json();
    if (!res.ok) { setMsg(data?.error || "Hata"); return; }
    setList(data);
  }

  useEffect(() => { 
    const t = setTimeout(() => { load().catch(()=>{}); }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  useEffect(() => { load().catch(()=>{}); }, []);

  return (
    <div className="grid" style={{ maxWidth: 980 }}>
      <h1>Gönüllüler</h1>
      <div className="card grid">
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Hızlı ara: isim / telefon / mahalle" />
        {msg ? <div style={{ color:"crimson" }}>{msg}</div> : null}
      </div>

      <div className="grid">
        {list.map((u) => (
          <div key={u.id} className="card">
            <div style={{ display:"flex", justifyContent:"space-between", gap:10, flexWrap:"wrap" }}>
              <div style={{ display:"flex", gap: 10, alignItems:"center" }}>
                {u.hasPhoto ? (
                  <img src={`/api/admin/user-photo/${u.id}`} alt="" style={{ width: 40, height: 40, borderRadius: 12, objectFit:"cover", border:"1px solid #eee" }} />
                ) : (
                  <div style={{ width: 40, height: 40, borderRadius: 12, border:"1px solid #eee", display:"grid", placeItems:"center", opacity:.6 }}>🙂</div>
                )}
                <div>
                  <b>{u.name}</b>
                  <div className="muted" style={{ fontSize: 12 }}>{u.neighborhood?.name || "Mahalle yok"} • {u.role || "-"} • {u.isActive ? "Aktif" : "Pasif"}</div>
                </div>
              </div>
              <div className="muted" style={{ fontSize: 12 }}>{u.phone}{u.email ? ` • ${u.email}` : ""}</div>
            </div>
          </div>
        ))}
        {list.length === 0 ? <div className="card">Sonuç yok.</div> : null}
      </div>
    </div>
  );
}
