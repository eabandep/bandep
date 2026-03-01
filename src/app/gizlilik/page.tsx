export default function Gizlilik() {
  return (
    <div className="grid" style={{ maxWidth: 900 }}>
      <h1>Gizlilik ve KVKK Aydınlatma</h1>
      <div className="card">
        <p>
          BANDEP, Bandırma’da mahalle bazlı afet hazırlığı ve gönüllü koordinasyonu amacıyla kurulmuş bir platformdur.
          Kayıt sırasında paylaştığınız veriler yalnızca organizasyon, eğitim/etkinlik duyuruları ve acil durum koordinasyonu amaçlarıyla işlenir.
        </p>
        <h2>Toplanan veriler</h2>
        <ul>
          <li>Kimlik/iletişim: ad-soyad, telefon, isteğe bağlı e-posta</li>
          <li>Organizasyon: mahalle, rol, aktif/pasif</li>
          <li>Fotoğraf: yalnızca açık rıza halinde, sadece adminlerin erişimiyle saklanır; halka açık yayınlanmaz</li>
        </ul>
        <h2>Paylaşım</h2>
        <p>
          Veriler amaç dışı üçüncü kişilerle paylaşılmaz. Sadece kanunen zorunlu hallerde yetkili mercilere sunulabilir.
        </p>
        <h2>Haklar</h2>
        <p>
          KVKK kapsamında; verilerinize erişme, düzeltme, silme ve işlenmesini kısıtlama haklarınız bulunur. Taleplerinizi organizasyon yöneticilerine iletebilirsiniz.
        </p>
      </div>
    </div>
  );
}
