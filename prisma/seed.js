const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  // Default settings
  await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      announcement: "BANDEP'e hoş geldiniz. Mahalleniz için gönüllü olun.",
      step1TermsVersion: "v1.0",
      step1TermsEffectiveAt: new Date("2026-03-01T00:00:00Z"),
      step1TermsText:
`Belge: Ön Kayıt Aydınlatma ve Kullanım Koşulları
Sürüm: v1.0
Yürürlük: 2026-03-01

Bu platform Bandırma’da mahalle bazlı afet hazırlığı gönüllü koordinasyonu amacıyla oluşturulmuştur.
Kayıt sırasında paylaştığım kişisel verileri (ad-soyad, telefon, isteğe bağlı e-posta, mahalle bilgisi) tamamen kendi isteğimle verdiğimi kabul ederim.
Veriler yalnızca organizasyon, eğitim/etkinlik duyuruları ve acil durum koordinasyonu amaçlarıyla işlenir; amaç dışı paylaşılmaz.
Bu platform resmi kurumların görevlerinin yerine geçmez; yönlendirmeler genel nitelikte olabilir.
KVKK kapsamındaki haklarımın bulunduğunu ve gizlilik metnünü okuduğumu kabul ederim.`,
      step2TermsVersion: "v1.0",
      step2TermsEffectiveAt: new Date("2026-03-01T00:00:00Z"),
      step2TermsText:
`Belge: Detaylı Kayıt Gönüllülük Beyanı ve Sorumluluk Sınırlandırma
Sürüm: v1.0
Yürürlük: 2026-03-01

Rol/aktiflik bilgilerimin mahalle içi gönüllü organizasyon amacıyla kullanılacağını kabul ederim.
Afet ve olağanüstü durumların risk içerdiğini bilirim; kendi güvenliğimden sorumluyum ve bilgi/tecrübe sınırlarımda hareket ederim.
Platform yöneticileri ve gönüllü organizasyonu, kasıt ve ağır ihmal halleri saklı kalmak üzere, yapılan bilgilendirme/koordinasyon faaliyetleri nedeniyle doğrudan/dolaylı zararlardan sorumlu tutulamaz.
Veriler bu grubun amaçları dışında asla paylaşılmaz; yalnızca kanunen zorunlu hallerde yetkili mercilere sunulabilir.
Fotoğraf eklemek opsiyoneldir; açık rıza verilmesi halinde fotoğraf yalnızca organizasyon amaçlı ve sadece yetkili yöneticilerin erişimiyle saklanır; halka açık yayınlanmaz.`,
    },
  });

  const neighborhoods = [
    "Paşabayır", "600 Evler", "Levent", "Hacı Yusuf", "Paşakonak", "Sunullah"
  ];
  for (const name of neighborhoods) {
    await prisma.neighborhood.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  // Sample news
  const existing = await prisma.newsPost.count();
  if (existing === 0) {
    await prisma.newsPost.create({
      data: {
        title: "DESHAK Eğitimleri Başlıyor",
        body: "Depremden Sonra Hayatta Kalma (DESHAK) eğitim programımız yakında duyurulacak.",
      },
    });
  }

  console.log("Seed completed");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
