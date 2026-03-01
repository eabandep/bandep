async function getNeighborhoods() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/neighborhoods`, { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export default async function Mahalleler() {
  const list = await getNeighborhoods();
  return (
    <div className="grid" style={{ maxWidth: 900 }}>
      <h1>Mahalleler</h1>
      <div className="grid">
        {list.map((n: any) => (
          <div key={n.id} className="card">
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
              <b>{n.name}</b>
              <span className="muted" style={{ fontSize: 12 }}>
                {n.completed} kayıt • {n.active} aktif
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
