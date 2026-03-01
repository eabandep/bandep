"use client";
import { useEffect, useState } from "react";

function buildEmergencyText(message: string) {
  const header = "🚨 ACİL DURUM AKTİF";
  const rules =
`LÜTFEN SADECE ŞU FORMATTA YAZIN:

AD SOYAD
MAHALLE
DURUM: (İYİ / YARDIM / DESTEK)
KONUM

❗ Gereksiz mesaj yazmayın
❗ Sadece ihtiyaç bildirin veya destek verin`;

  const info = message?.trim() ? `\n\n${message.trim()}` : "";
  return `${header}\n\n${rules}${info}`;
}

function WhatsAppTemplateBox({ message }: { message: string }) {
  const text = buildEmergencyText(message);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      alert("Mesaj kopyalandı ✅");
    } catch {
      alert("Kopyalama başarısız");
    }
  }

  return (
    <div className="card grid">
      <b>WhatsApp Acil Mesajı</b>
      <textarea readOnly value={text} rows={10} style={{ fontFamily: "monospace" }} />
      <button onClick={copy} type="button">Kopyala</button>
      <div className="muted" style={{ fontSize: 12 }}>Bu mesajı ana WhatsApp grubuna gönder.</div>
    </div>
  );
}

export default function AdminAcilMod() {
  const [enabled, setEnabled] = useState(false);
  const [message, setMessage] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        setEnabled(!!d.emergencyMode);
        setMessage(d.emergencyMessage || "");
      })
      .catch(() => {});
  }, []);

  async function save(nextEnabled?: boolean) {
    setMsg("");
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        emergencyMode: nextEnabled ?? enabled,
        emergencyMessage: message,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data?.error || "Hata");
      return;
    }
    setEnabled(!!data.emergencyMode);
    setMessage(data.emergencyMessage || "");
    setMsg("Kaydedildi ✅");
    setTimeout(() => setMsg(""), 1200);
  }

  return (
    <div className="grid" style={{ maxWidth: 820 }}>
      <h1>Acil Mod Yönetimi</h1>

      <div className="card grid">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <b>Durum: {enabled ? "AÇIK" : "KAPALI"}</b>
          <div style={{ display: "flex", gap: 10 }}>
            {!enabled ? (
              <button type="button" onClick={() => save(true)}>Acil Modu Aç</button>
            ) : (
              <button type="button" onClick={() => save(false)}>Acil Modu Kapat</button>
            )}
          </div>
        </div>

        <label className="muted" style={{ fontSize: 12 }}>
          Acil mesaj (ana sayfada görünecek). Kısa ve net yaz.
        </label>
        <textarea
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Örn: Deprem olduysa önce güvenli alana geçin. Acil bildirim için 'Acil' sayfasını kullanın."
        />

        <button type="button" onClick={() => save()}>Mesajı Kaydet</button>

        {msg && <div style={{ color: msg.includes("✅") ? "green" : "crimson" }}>{msg}</div>}
        <div className="muted" style={{ fontSize: 12 }}>
          Not: WhatsApp şu an admin duyuru modunda. Acil durumda protokol ile açılabilir.
        </div>
      </div>

      <WhatsAppTemplateBox message={message} />
    </div>
  );
}
