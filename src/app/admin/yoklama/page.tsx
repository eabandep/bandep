"use client";
import { useEffect, useState } from "react";

export default function Yoklama() {
  const [users, setUsers] = useState<any[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [msg, setMsg] = useState("");

  async function load() {
    const res = await fetch("/api/admin/attendance");
    const data = await res.json();
    if (!res.ok) { setMsg(data?.error || "Hata"); return; }
    setUsers(data);
  }

  useEffect(() => { load().catch(()=>{}); }, []);

  async function mark(userId: string) {
    await fetch("/api/admin/attendance", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ userId, status: "PRESENT" })
    });
    setDone(prev => [...prev, userId]);
  }

  return (
    <div className="grid" style={{ maxWidth: 980 }}>
      <h1>Yoklama</h1>
      {msg ? <div style={{ color:"crimson" }}>{msg}</div> : null}
      <div className="grid">
        {users.map(u => (
          <div key={u.id} className="card" style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:10, flexWrap:"wrap", background: done.includes(u.id) ? "#e6ffed" : "white" }}>
            <div>
              <b>{u.name}</b>
              <div className="muted" style={{ fontSize: 12 }}>{u.neighborhood?.name || "Mahalle yok"} • {u.phone}</div>
            </div>
            <button type="button" onClick={()=>mark(u.id)}>Geldi</button>
          </div>
        ))}
      </div>
    </div>
  );
}
