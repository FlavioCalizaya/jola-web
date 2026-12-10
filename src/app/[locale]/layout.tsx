import type { Metadata, Viewport } from "next";
import { Archivo_Black, Roboto } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppFloat } from "@/components/shared/WhatsAppFloat";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";

import "../globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.name} — ${siteConfig.tagline}`,
      template: `%s | ${siteConfig.name}`,
    },
    description:
      locale === "es"
        ? "JOLA School es un colegio bilingüe en Cochabamba, Bolivia. Una educación bilingüe que inspira a los estudiantes a aprender, crear, liderar y transformar su mundo."
        : "JOLA School is a bilingual school in Cochabamba, Bolivia. A bilingual education that inspires students to learn, create, lead and make a difference in their world.",
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "education",
    keywords:
      locale === "es"
        ? [
            "jolaschool",
            "JOLA School",
            "colegio bilingüe Cochabamba",
            "colegio Tiquipaya",
            "educación bilingüe Bolivia",
            "colegio privado Cochabamba",
          ]
        : [
            "jolaschool",
            "JOLA School",
            "bilingual school Cochabamba",
            "school in Tiquipaya",
            "bilingual education Bolivia",
            "private school Cochabamba",
          ],
    formatDetection: { email: false, address: false, telephone: false },
    icons: {
      icon: "/favicon.ico",
      apple: "/logo.png",
    },
    verification: siteConfig.googleSiteVerification
      ? { google: siteConfig.googleSiteVerification }
      : undefined,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: locale === "es" ? "es_BO" : "en_US",
      images: [
        {
          url: "/images/placeholders/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/images/placeholders/og-image.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${roboto.variable} ${archivoBlack.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-cream text-ink antialiased">
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main-content"
            className="sr-only z-[100] rounded-full bg-navy px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {locale === "es" ? "Ir al contenido" : "Skip to content"}
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <WhatsAppFloat />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
