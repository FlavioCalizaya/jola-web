import { ArrowUpRight } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { PageCta } from "@/components/shared/PageCta";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildPageMetadata({
    locale: locale as Locale,
    namespace: "clubs",
    path: "/life-at-jola/clubs",
  });
}

export default async function ClubsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Clubs");
  const admissions = await getTranslations("Admissions");
  const common = await getTranslations("Common");

  // Each key matches a logo in /public/images/clubs.
  const clubs = t.raw("items") as Array<{
    key: string;
    title: string;
    description: string;
  }>;

  return (
    <>
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        description={t("hero.description")}
        image="/images/home-campus/students.jpeg"
        alt={t("hero.alt")}
        pageLabel={t("hero.pageLabel")}
      >
        <Link
          href="/admissions/book-a-visit"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-7 py-3 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-navy-deep transition-colors hover:bg-gold-soft"
        >
          {common("bookVisit")}
          <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.8} />
        </Link>
      </PageHero>

      <section className="bg-cream py-20 lg:py-28" id="clubs">
        <div className="shell flex flex-wrap justify-center gap-6">
          {clubs.map((club, index) => (
            <Reveal
              key={club.key}
              as="article"
              delay={(index % 4) * 0.06}
              className="group flex w-full flex-col overflow-hidden rounded-[1.75rem] border border-navy/10 bg-white shadow-card sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
            >
              <Photo
                src={`/images/clubs/${club.key}.jpeg`}
                alt={t("logoAlt", { name: club.title })}
                className="aspect-square w-full bg-white"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="border-t border-navy/10 p-6">
                <h2 className="font-display text-xl leading-tight text-navy">
                  {club.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {club.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <PageCta
        title={admissions("cta.title")}
        body={admissions("cta.body")}
        ctaLabel={admissions("cta.button")}
        image="/images/high-school/high-school-09.jpeg"
        imageAlt={t("hero.alt")}
        eyebrow={t("hero.eyebrow")}
      />
    </>
  );
}
