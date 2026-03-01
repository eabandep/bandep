"use client";
import { useEffect, useState } from "react";

export default function KayitStep1() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [neighborhoodId, setNeighborhoodId] = useState("");
  const [termsText, setTermsText] = useState("");
  const [termsVersion, setTermsVersion] = useState("v1.0");
  const [accepted, setAccepted] = useState(false);
  const [msg, setMsg] = useState("");
  const [neighborhoods, setNeighborhoods] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/settings").then(r=>r.json()).then(d=>{
      setTermsText(d.step1TermsText || "");
      setTermsVersion(d.step1TermsVersion || "v1.0");
    }).catch(()=>{});
    fetch("/api/neighborhoods").then(r=>r.json()).then(setNeighborhoods).catch(()=>{});
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    if (!accepted) { setMsg("Devam etmek için metni onaylamalısın."); return; }

    const res = await fetch("/api/register/step1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, email, neighborhoodId, termsVersion, accepted }),
    });
    const data = await res.json();
    if (!res.ok) { setMsg(data?.error || "Hata"); return; }

    localStorage.setItem("bandep_userId", data.userId);
    setMsg("Ön kayıt tamam ✅ Detaylı kayıt için devam et.");
    window.location.href = `/kayit/devam?userId=${encodeURIComponent(data.userId)}`;
  }

  return (
    <div className="grid" style={{ maxWidth: 900 }}>
      <h1>Gönüllü Kayıt (1/2)</h1>

      <form onSubmit={submit} className="card grid">
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Ad Soyad" required />
        <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Telefon (05xx...)" required />
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="E-posta (opsiyonel)" />

        <select value={neighborhoodId} onChange={(e)=>setNeighborhoodId(e.target.value)} required>
          <option value="">Mahalle seç</option>
          {neighborhoods.map(n => <option key={n.id} value={n.id}>{n.name}</option>)}
        </select>

        <div className="card" style={{ background:"#fafafa" }}>
          <b>Okunacak Metin (Ön Kayıt)</b>
          <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>Sürüm: {termsVersion}</div>
          <div style={{ whiteSpace:"pre-wrap", marginTop: 8, maxHeight: 220, overflow: "auto" }}>
            {termsText || "Metin yükleniyor..."}
          </div>
          <label style={{ display:"flex", gap:8, alignItems:"center", marginTop: 10 }}>
            <input type="checkbox" checked={accepted} onChange={(e)=>setAccepted(e.target.checked)} />
            Metni okudum, anladım ve kabul ediyorum.
          </label>
        </div>

        <button type="submit">Devam Et</button>
        {msg ? <div style={{ color: msg.includes("✅") ? "green" : "crimson" }}>{msg}</div> : null}
      </form>
    </div>
  );
}
