async function getNews() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/news`, { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export default async function Haberler() {
  const list = await getNews();
  return (
    <div className="grid" style={{ maxWidth: 900 }}>
      <h1>Haberler</h1>
      {list.map((p: any) => (
        <div key={p.id} className="card">
          <div className="muted" style={{ fontSize: 12 }}>{new Date(p.publishedAt).toLocaleString("tr-TR")}</div>
          <h2 style={{ margin: "6px 0 8px" }}>{p.title}</h2>
          <div style={{ whiteSpace: "pre-wrap" }}>{p.body}</div>
        </div>
      ))}
      {list.length === 0 ? <div className="card">Henüz haber yok.</div> : null}
    </div>
  );
}
