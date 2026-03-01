import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BANDEP • Bandırma Deprem Gönüllü Ağı",
  description: "Bandırma’da mahalle bazlı afet hazırlığı gönüllü koordinasyonu.",
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <div className="container">
          <header className="header">
            <a className="brand" href="/">BANDEP</a>
            <nav className="nav">
              <a href="/haberler">Haberler</a>
              <a href="/egitim">DESHAK</a>
              <a href="/mahalleler">Mahalleler</a>
              <a href="/kayit">Gönüllü Ol</a>
              <a href="/gizlilik">Gizlilik</a>
            </nav>
          </header>
          <main>{children}</main>
          <footer className="footer">
            <div>BANDEP • Bandırma Deprem Gönüllü Ağı</div>
            <div className="muted">Bu platform gönüllülük esaslıdır.</div>
          </footer>
        </div>
      </body>
    </html>
  );
}
