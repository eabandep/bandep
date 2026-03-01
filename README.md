# BANDEP (Bandırma Deprem Gönüllü Ağı)

Bu repo, BANDEP için minimal ama sağlam bir Next.js + Prisma + Postgres uygulamasıdır.

## Özellikler
- 2 kademeli kayıt (Step1/Step2) + KVKK/koşullar metinleri (sürümleme)
- Admin panel (token ile) + içerik yönetimi
- Duyuru + Haberler (fotoğraflı değil, metin tabanlı)
- Mahalleler + istatistikler
- Özel (public olmayan) foto yükleme (sadece admin görebilir)
- Acil Mod (admin aç/kapat) + Ana sayfada acil bandı
- Acil bildirim formu (/acil) + telefonla kullanıcı eşleştirme
- Yoklama sistemi
- Basit anti-spam (rate limit + honeypot + minimum süre)

## Yerel çalıştırma (Docker)
1) `.env.example` → `.env` kopyala ve düzenle
2) `docker compose up -d --build`
3) İlk kurulum:
   - `docker compose exec app npx prisma migrate dev`
   - `docker compose exec app npm run seed`

## Prod
- Hetzner VPS + Docker Compose
- Reverse proxy: Caddy/Nginx

> Not: ADMIN_TOKEN mutlaka uzun ve tahmin edilemez olsun.
