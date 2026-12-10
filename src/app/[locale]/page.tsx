import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { AcademicsHome } from "@/components/home/AcademicsHome";
import { AdmissionsSection } from "@/components/home/AdmissionsSection";
import { Beyond } from "@/components/home/Beyond";
import { Campus } from "@/components/home/Campus";
import { ChallengingMinds } from "@/components/home/ChallengingMinds";
import { DayAtJola } from "@/components/home/DayAtJola";
import { Director } from "@/components/home/Director";
import { Experience } from "@/components/home/Experience";
import { ExploreCards } from "@/components/home/ExploreCards";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { LocationContact } from "@/components/home/LocationContact";
import { NurturingSouls } from "@/components/home/NurturingSouls";
import { QuickFacts } from "@/components/home/QuickFacts";
import { SmallClasses } from "@/components/home/SmallClasses";
import { Stallions } from "@/components/home/Stallions";
import { StoriesHome } from "@/components/home/StoriesHome";
import { Testimonials } from "@/components/home/Testimonials";
import { Values } from "@/components/home/Values";
import { WhatMakes } from "@/components/home/WhatMakes";
import { WhyJola } from "@/components/home/WhyJola";
import { routing, type Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/metadata";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { serializeJsonLd } from "@/lib/utils";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return buildPageMetadata({
    locale: locale as Locale,
    namespace: "home",
    path: "",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const typedLocale = locale as Locale;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "School",
    "@id": `${siteConfig.url}/#school`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    legalName: "JOLA School",
    url: siteConfig.url,
    logo: absoluteUrl("/logo.png"),
    image: absoluteUrl("/images/placeholders/og-image.jpg"),
    description:
      typedLocale === "es"
        ? "JOLA School es un colegio bilingüe en Tiquipaya, Cochabamba, Bolivia. Educación bilingüe de K–12 que desafía mentes y nutre almas."
        : "JOLA School is a bilingual school in Tiquipaya, Cochabamba, Bolivia. K–12 bilingual education that challenges minds and nurtures souls.",
    slogan: siteConfig.tagline,
    telephone: siteConfig.phone,
    email: siteConfig.admissionsEmail,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    hasMap: siteConfig.mapUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: siteConfig.openingHours.days,
      opens: siteConfig.openingHours.opens,
      closes: siteConfig.openingHours.closes,
    },
    areaServed: [
      { "@type": "City", name: "Cochabamba" },
      { "@type": "City", name: "Tiquipaya" },
      { "@type": "Country", name: "Bolivia" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "admissions",
        email: siteConfig.admissionsEmail,
        telephone: siteConfig.phone,
        availableLanguage: ["es", "en"],
        areaServed: "BO",
      },
    ],
    sameAs: siteConfig.social
      .filter((item) => item.url)
      .map((item) => item.url as string),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: typedLocale === "es" ? "es-BO" : "en",
    publisher: { "@id": `${siteConfig.url}/#school` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([organizationSchema, websiteSchema]),
        }}
      />
      <Hero />
      <ExploreCards />
      <QuickFacts />
      <WhyJola />
      <ChallengingMinds />
      <NurturingSouls />
      <Journey />
      <Experience />
      <SmallClasses />
      <AcademicsHome />
      <Beyond />
      <Values />
      <DayAtJola />
      <Campus />
      <Stallions />
      <StoriesHome locale={typedLocale} />
      <Director />
      <Testimonials locale={typedLocale} />
      <WhatMakes />
      <AdmissionsSection />
      <LocationContact />
      <FinalCta />
    </>
  );
}
