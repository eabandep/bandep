"use client";
import { useEffect, useState } from "react";

export default function AdminIcerik() {
  const [announcement, setAnnouncement] = useState("");
  const [step1TermsText, setStep1TermsText] = useState("");
  const [step1TermsVersion, setStep1TermsVersion] = useState("v1.0");
  const [step2TermsText, setStep2TermsText] = useState("");
  const [step2TermsVersion, setStep2TermsVersion] = useState("v1.0");

  const [newsTitle, setNewsTitle] = useState("");
  const [newsBody, setNewsBody] = useState("");

  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/settings", { cache:"no-store" }).then(r=>r.json()).then(d=>{
      setAnnouncement(d.announcement || "");
      setStep1TermsText(d.step1TermsText || "");
      setStep1TermsVersion(d.step1TermsVersion || "v1.0");
      setStep2TermsText(d.step2TermsText || "");
      setStep2TermsVersion(d.step2TermsVersion || "v1.0");
    }).catch(()=>{});
  }, []);

  async function saveSettings() {
    setMsg("");
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type":"application/json" },
      body: JSON.stringify({
        announcement,
        step1TermsText,
        step1TermsVersion,
        step2TermsText,
        step2TermsVersion,
      }),
    });
    const data = await res.json();
    if (!res.ok) { setMsg(data?.error || "Hata"); return; }
    setMsg("Kaydedildi ✅");
    setTimeout(()=>setMsg(""), 1200);
  }

  async function publishNews() {
    setMsg("");
    const res = await fetch("/api/admin/news", {
      method: "POST",
      headers: { "Content-Type":"application/json" },
      body: JSON.stringify({ title: newsTitle, body: newsBody }),
    });
    const data = await res.json();
    if (!res.ok) { setMsg(data?.error || "Hata"); return; }
    setNewsTitle(""); setNewsBody("");
    setMsg("Haber eklendi ✅");
    setTimeout(()=>setMsg(""), 1200);
  }

  return (
    <div className="grid" style={{ maxWidth: 980 }}>
      <h1>Duyuru / Metin / Haber</h1>

      <div className="card grid">
        <b>Duyuru</b>
        <textarea rows={4} value={announcement} onChange={(e)=>setAnnouncement(e.target.value)} />
        <button type="button" onClick={saveSettings}>Kaydet</button>
        {msg ? <div style={{ color: msg.includes("✅") ? "green" : "crimson" }}>{msg}</div> : null}
      </div>

      <div className="card grid">
        <b>Ön Kayıt Metni</b>
        <input value={step1TermsVersion} onChange={(e)=>setStep1TermsVersion(e.target.value)} placeholder="Sürüm (örn v1.1)" />
        <textarea rows={10} value={step1TermsText} onChange={(e)=>setStep1TermsText(e.target.value)} />
        <button type="button" onClick={saveSettings}>Kaydet</button>
      </div>

      <div className="card grid">
        <b>Detaylı Kayıt Metni</b>
        <input value={step2TermsVersion} onChange={(e)=>setStep2TermsVersion(e.target.value)} placeholder="Sürüm (örn v1.1)" />
        <textarea rows={10} value={step2TermsText} onChange={(e)=>setStep2TermsText(e.target.value)} />
        <button type="button" onClick={saveSettings}>Kaydet</button>
      </div>

      <div className="card grid">
        <b>Haber Ekle</b>
        <input value={newsTitle} onChange={(e)=>setNewsTitle(e.target.value)} placeholder="Başlık" />
        <textarea rows={6} value={newsBody} onChange={(e)=>setNewsBody(e.target.value)} placeholder="Kısa haber / eğitim duyurusu" />
        <button type="button" onClick={publishNews}>Yayınla</button>
      </div>
    </div>
  );
}
