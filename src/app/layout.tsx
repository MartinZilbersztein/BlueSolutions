import type { Metadata, Viewport } from "next";
import { Inter, Syne } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { LanguageProvider } from "@/context/LanguageContext";
import { site } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "hsl(222 47% 6%)" },
  ],
  width: "device-width",
  initialScale: 1,
};

const siteUrl = getSiteUrl();
const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "desarrollo de software a medida",
    "desarrollo de software Buenos Aires",
    "desarrollo web CABA",
    "diseño de páginas web Buenos Aires",
    "desarrollo de aplicaciones",
    "sistemas de gestión para pymes",
    "automatización de procesos",
    "software para pymes",
    "Blue Solutions",
  ],
  authors: [{ name: site.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Datos de negocio para Google (aparecer en búsquedas locales de CABA / Buenos Aires).
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#business`,
  name: site.name,
  description: site.description,
  url: siteUrl,
  logo: `${siteUrl}${site.logo.src}`,
  image: `${siteUrl}/opengraph-image`,
  telephone: site.phone,
  email: site.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ciudad Autónoma de Buenos Aires",
    addressRegion: "CABA",
    addressCountry: "AR",
  },
  areaServed: [
    { "@type": "City", name: "Ciudad Autónoma de Buenos Aires" },
    { "@type": "State", name: "Provincia de Buenos Aires" },
    { "@type": "Country", name: "Argentina" },
  ],
  knowsLanguage: ["es", "en"],
  sameAs: site.sameAs,
  serviceType: [
    "Desarrollo de software a medida",
    "Desarrollo de sitios web",
    "Desarrollo de aplicaciones",
    "Sistemas de gestión",
    "Automatización de procesos",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${syne.variable}`}>
      <body className="min-h-screen font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFab />
        </LanguageProvider>
      </body>
    </html>
  );
}
