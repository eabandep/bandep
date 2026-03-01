"use client";
import { useEffect, useState } from "react";
type Status = "ok" | "need_help" | "helping";

export default function AcilForm() {
  const [userId, setUserId] = useState<string>("");
  const [identified, setIdentified] = useState<{ name: string; neighborhood: string } | null>(null);

  const [phone, setPhone] = useState("");
  const [lookupMsg, setLookupMsg] = useState("");

  const [status, setStatus] = useState<Status>("need_help");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");

  const [loc, setLoc] = useState<{ lat?: number; lng?: number }>({});
  const [locMsg, setLocMsg] = useState("");

  const [website, setWebsite] = useState("");
  const [startedAtMs, setStartedAtMs] = useState<number>(Date.now());

  const [emergencyMode, setEmergencyMode] = useState<boolean>(false);
  const [emergencyMessage, setEmergencyMessage] = useState<string>("");

  useEffect(() => {
    setStartedAtMs(Date.now());
    const id = localStorage.getItem("bandep_userId") || "";
    if (id) setUserId(id);

    fetch("/api/settings", { cache: "no-store" })
      .then(r => r.json())
      .then(d => {
        setEmergencyMode(!!d.emergencyMode);
        setEmergencyMessage(d.emergencyMessage || "");
        if (!d.emergencyMode) setStatus("ok");
      })
      .catch(()=>{});
  }, []);

  async function lookup() {
    setLookupMsg("");
    const res = await fetch("/api/user/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone }),
    });
    const data = await res.json();
    if (!res.ok) {
      setLookupMsg(data?.error || "Bulunamadı");
      return;
    }
    setUserId(data.userId);
    localStorage.setItem("bandep_userId", data.userId);
    setIdentified({ name: data.name, neighborhood: data.neighborhood });
    setLookupMsg("Kayıt bulundu ✅");
  }

  function getLocation() {
    setLocMsg("");
    if (!navigator.geolocation) {
      setLocMsg("Konum desteklenmiyor.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLoc({ lat: p.coords.latitude, lng: p.coords.longitude });
        setLocMsg("Konum alındı ✅");
      },
      () => setLocMsg("Konum alınamadı (izin gerekli)."),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");

    if (!userId) {
      setMsg("Önce telefonla kaydını bulmalısın.");
      return;
    }
    if (!emergencyMode && status !== "ok") {
      setMsg("Acil mod kapalıyken sadece 'İyiyim' bildirimi gönderilebilir.");
      return;
    }

    const res = await fetch("/api/emergency/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        status,
        note,
        ...loc,
        website,
        startedAtMs,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      setMsg(data?.error || "Gönderilemedi");
      return;
    }
    setMsg("Bildirim alındı ✅");
  }

  return (
    <div className="grid" style={{ maxWidth: 860 }}>
      <h1>Acil Bildirim</h1>

      {!emergencyMode ? (
        <section className="card" style={{ background:"#fafafa" }}>
          <b>ℹ️ Acil Mod şu an kapalı</b>
          <div className="muted" style={{ marginTop: 6 }}>
            Şu anda yalnızca <b>“İyiyim”</b> durum bildirimi alınır. Yardım talepleri için lütfen resmi kurumları (112 vb.) takip edin.
            Acil durumda BANDEP yöneticileri acil modu açacaktır.
          </div>
        </section>
      ) : (
        <section className="card" style={{ borderColor:"#f2caca", background:"#fff5f5" }}>
          <b style={{ color:"#b42318" }}>🚨 ACİL MOD AKTİF</b>
          {emergencyMessage ? <div style={{ marginTop: 6, whiteSpace:"pre-wrap" }}>{emergencyMessage}</div> : null}
        </section>
      )}

      <section className="card">
        <b>Kayıtlı kişi</b>
        {userId ? (
          <div className="muted" style={{ marginTop: 6 }}>
            Kayıt tespit edildi. {identified ? <span>({identified.name} • {identified.neighborhood})</span> : <span>(ID mevcut)</span>}
          </div>
        ) : (
          <div style={{ marginTop: 10 }}>
            <div className="muted" style={{ fontSize: 12 }}>Telefonunu yaz → kaydını bulalım. (SMS yok.)</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Telefon (05xx...)" style={{ flex: "1 1 240px" }} />
              <button type="button" onClick={lookup}>Kaydımı Bul</button>
            </div>
            {lookupMsg ? <div style={{ marginTop: 8, color: lookupMsg.includes("✅") ? "green" : "crimson" }}>{lookupMsg}</div> : null}
          </div>
        )}
      </section>

      <form onSubmit={submit} className="card grid">
        <b>Durum</b>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <label style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <input type="radio" name="status" checked={status === "need_help"} onChange={() => setStatus("need_help")} disabled={!emergencyMode} />
            Yardım lazım
          </label>
          <label style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <input type="radio" name="status" checked={status === "helping"} onChange={() => setStatus("helping")} disabled={!emergencyMode} />
            Yardım ediyorum
          </label>
          <label style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <input type="radio" name="status" checked={status === "ok"} onChange={() => setStatus("ok")} />
            İyiyim
          </label>
        </div>

        <textarea value={note} onChange={(e)=>setNote(e.target.value)} rows={4}
          placeholder="Kısa not (opsiyonel): yaralı var / çocuk var / adres tarifi / kaç kişi vb. (max 300)" />

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <button type="button" onClick={getLocation}>Konumumu Al (opsiyonel)</button>
          {locMsg ? <span className="muted" style={{ fontSize: 12 }}>{locMsg}</span> : null}
        </div>

        <div style={{ position:"absolute", left:"-10000px", top:"auto", width:1, height:1, overflow:"hidden" }}>
          <label>Website</label>
          <input value={website} onChange={(e)=>setWebsite(e.target.value)} autoComplete="off" tabIndex={-1} />
        </div>

        <button type="submit" style={{ borderColor:"#b42318", color:"#b42318", fontWeight: 800 }}>Bildirimi Gönder</button>
        {msg ? <div style={{ color: msg.includes("✅") ? "green" : "crimson" }}>{msg}</div> : null}
      </form>
    </div>
  );
}
