import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import MarketingAnalytics from "./components/MarketingAnalytics";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const siteUrl = "https://escalandolabs.com";
const title = "Escalando Labs | Pedidos por WhatsApp con tu catálogo";
const description =
  "Un asistente que contesta tu WhatsApp con tus productos y tus precios, toma pedidos y te pasa la charla si no sabe. Para negocios de cualquier rubro.";
const socialPreview = "/social-preview.png";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Escalando Labs",
      url: siteUrl,
      logo: `${siteUrl}/brand-icon.png`,
      email: "contacto@escalandolabs.com",
      areaServed: "AR",
    },
    {
      "@type": "WebSite",
      name: "Escalando Labs",
      url: siteUrl,
      inLanguage: "es-AR",
    },
    {
      "@type": "SoftwareApplication",
      name: "Escalando Labs",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: siteUrl,
      description,
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Escalando Labs",
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Escalando Labs",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: socialPreview,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialPreview],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "facebook-domain-verification": "tbb7n7mei2yxobklfunj2iysvko2rc",
    "google-site-verification": "0JQkwQfyjT44o7esLqmL58lsduhire02MxJwdokHMnc",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={`${archivo.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full bg-[var(--background)] font-sans text-[var(--text-primary)]">
        {children}
        <MarketingAnalytics />
      </body>
    </html>
  );
}
