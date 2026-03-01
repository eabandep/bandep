"use client";
import { useEffect, useMemo, useState } from "react";

export default function KayitStep2() {
  const params = useMemo(() => new URLSearchParams(typeof window !== "undefined" ? window.location.search : ""), []);
  const initialUserId = params.get("userId") || "";

  const [userId, setUserId] = useState(initialUserId);
  const [role, setRole] = useState("Gönüllü");
  const [isActive, setIsActive] = useState(true);

  const [termsText, setTermsText] = useState("");
  const [termsVersion, setTermsVersion] = useState("v1.0");
  const [accepted, setAccepted] = useState(false);

  const [photoConsent, setPhotoConsent] = useState(false);
  const [photoMsg, setPhotoMsg] = useState("");
  const [hasUploadedPhoto, setHasUploadedPhoto] = useState(false);

  const [msg, setMsg] = useState("");

  useEffect(() => {
    const ls = localStorage.getItem("bandep_userId") || "";
    if (!userId && ls) setUserId(ls);
    fetch("/api/settings").then(r=>r.json()).then(d=>{
      setTermsText(d.step2TermsText || "");
      setTermsVersion(d.step2TermsVersion || "v1.0");
    }).catch(()=>{});
  }, [userId]);

  async function uploadPhoto(file: File) {
    setPhotoMsg("");
    if (!userId) { setPhotoMsg("userId yok"); return; }
    if (!photoConsent) { setPhotoMsg("Fotoğraf için açık rıza gerekli (opsiyonel)."); return; }

    const fd = new FormData();
    fd.append("userId", userId);
    fd.append("photoConsent", "true");
    fd.append("file", file);

    const res = await fetch("/api/upload/user-photo", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) { setPhotoMsg(data?.error || "Yükleme hatası"); return; }

    setHasUploadedPhoto(true);
    setPhotoMsg("Fotoğraf kaydedildi ✅");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    if (!userId) { setMsg("userId yok (ön kayıt gerekli)."); return; }
    if (!accepted) { setMsg("Devam etmek için metni onaylamalısın."); return; }

    const res = await fetch("/api/register/step2", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, role, isActive, termsVersion, accepted }),
    });
    const data = await res.json();
    if (!res.ok) { setMsg(data?.error || "Hata"); return; }

    localStorage.setItem("bandep_userId", userId);
    setMsg("Kayıt tamam ✅");
  }

  return (
    <div className="grid" style={{ maxWidth: 900 }}>
      <h1>Detaylı Kayıt (2/2)</h1>

      <form onSubmit={submit} className="card grid">
        <input value={userId} onChange={(e)=>setUserId(e.target.value)} placeholder="userId" required />

        <select value={role} onChange={(e)=>setRole(e.target.value)}>
          <option value="Gönüllü">Gönüllü</option>
          <option value="Mahalle Sorumlusu">Mahalle Sorumlusu</option>
          <option value="İlk Yardım">İlk Yardım</option>
          <option value="Lojistik">Lojistik</option>
        </select>

        <label style={{ display:"flex", gap:8, alignItems:"center" }}>
          <input type="checkbox" checked={isActive} onChange={(e)=>setIsActive(e.target.checked)} />
          Aktifim (Toplantı/etkinliklere katılabilirim)
        </label>

        <div className="card" style={{ background:"#fafafa" }}>
          <b>Okunacak Metin (Detaylı Kayıt)</b>
          <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>Sürüm: {termsVersion}</div>
          <div style={{ whiteSpace:"pre-wrap", marginTop: 8, maxHeight: 220, overflow: "auto" }}>
            {termsText || "Metin yükleniyor..."}
          </div>
          <label style={{ display:"flex", gap:8, alignItems:"center", marginTop: 10 }}>
            <input type="checkbox" checked={accepted} onChange={(e)=>setAccepted(e.target.checked)} />
            Metni okudum, anladım ve kabul ediyorum.
          </label>
        </div>

        <div className="card" style={{ background:"#fff" }}>
          <b>Fotoğraf (opsiyonel)</b>
          <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>
            Toplantılarda tanışma/isim eşleştirme kolaylığı için. Halka açık paylaşılmaz; sadece admin görür.
          </div>

          <label style={{ display:"flex", gap:8, alignItems:"center", marginTop: 10 }}>
            <input type="checkbox" checked={photoConsent} onChange={(e)=>setPhotoConsent(e.target.checked)} />
            Fotoğrafımın organizasyon amaçlı kullanılmasına açık rıza veriyorum. <a href="/gizlilik" target="_blank" rel="noreferrer">Gizlilik</a>
          </label>

          <input
            type="file"
            accept="image/*"
            capture="environment"
            disabled={!photoConsent}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) uploadPhoto(f);
            }}
            style={{ marginTop: 10 }}
          />

          {hasUploadedPhoto ? <div className="muted" style={{ marginTop: 8, fontSize: 12 }}>Fotoğraf yüklendi (sadece admin görür).</div> : null}
          {photoMsg ? <div style={{ marginTop: 8, color: photoMsg.includes("✅") ? "green" : "crimson" }}>{photoMsg}</div> : null}
        </div>

        <button type="submit">Kaydı Tamamla</button>
        {msg ? <div style={{ color: msg.includes("✅") ? "green" : "crimson" }}>{msg}</div> : null}
      </form>
    </div>
  );
}
