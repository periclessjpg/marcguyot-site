import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ImageProtection } from "@/components/ImageProtection";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";
import "./globals.css";

// Polices : Cormorant Garamond (titres, élégante) et Inter (texte, très lisible).
// next/font les télécharge à la construction et les sert depuis le site lui-même.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const t = getDictionary();

// Référencement : informations communes à toutes les pages.
// Chaque page définit son propre titre, qui devient « Titre | Marc Guyot ».
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${t.site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: t.site.description,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#faf6ef",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={t.locale} className={`${cormorant.variable} ${inter.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-creme focus:px-4 focus:py-2"
        >
          {t.nav.skipToContent}
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <ImageProtection />
      </body>
    </html>
  );
}
