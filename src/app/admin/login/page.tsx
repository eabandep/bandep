"use client";
import { useMemo, useState } from "react";

export default function AdminLogin() {
  const params = useMemo(() => new URLSearchParams(typeof window !== "undefined" ? window.location.search : ""), []);
  const nextPath = params.get("next") || "/admin";

  const [token, setToken] = useState("");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    const data = await res.json();
    if (!res.ok) { setMsg(data?.error || "Hata"); return; }
    window.location.href = nextPath;
  }

  return (
    <div className="grid" style={{ maxWidth: 720 }}>
      <h1>Admin Giriş</h1>
      <form onSubmit={submit} className="card grid">
        <input value={token} onChange={(e)=>setToken(e.target.value)} placeholder="Admin Token" />
        <button type="submit">Giriş</button>
        {msg ? <div style={{ color:"crimson" }}>{msg}</div> : null}
        <div className="muted" style={{ fontSize: 12 }}>Token, sunucudaki .env dosyasında ADMIN_TOKEN olarak bulunur.</div>
      </form>
    </div>
  );
}
