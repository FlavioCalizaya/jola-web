import { ArrowUpRight } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { CampusGrid } from "@/components/home/Campus";
import { Stallions } from "@/components/home/Stallions";
import { PageCta } from "@/components/shared/PageCta";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { routing, type Locale } from "@/i18n/routing";

const experienceMeta = [
  { image: "/images/experience/science.jpeg", anchor: "science" },
  { image: "/images/experience/robotics.jpeg", anchor: "robotics" },
  { image: "/images/experience/arts.jpeg", anchor: "arts" },
  { image: "/images/experience/music.jpeg", anchor: "music" },
  { image: "/images/experience/sports.jpeg", anchor: "sports" },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildPageMetadata({
    locale: locale as Locale,
    namespace: "life",
    path: "/life-at-jola",
  });
}

export default async function LifePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Life");
  const homeExperience = await getTranslations("Home.Experience");
  const homeCampus = await getTranslations("Home.Campus");
  const admissions = await getTranslations("Admissions");
  const common = await getTranslations("Common");

  const experienceItems = homeExperience.raw("items") as Array<{
    key: string;
    title: string;
    tagline: string;
    alt: string;
  }>;

  return (
    <>
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        description={t("hero.description")}
        image="/images/high-school/high-school-08.jpeg"
        alt={t("hero.alt")}
        pageLabel={t("hero.eyebrow")}
      >
        <Link
          href="/admissions/book-a-visit"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-7 py-3 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-navy-deep transition-colors hover:bg-gold-soft"
        >
          {common("bookVisit")}
          <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.8} />
        </Link>
      </PageHero>

      <section className="bg-cream py-24 lg:py-32" id="experience">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow={t("experience.eyebrow")}
              title={t("experience.title")}
              intro={t("experience.intro")}
            />
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {experienceItems.map((item, index) => {
              const meta = experienceMeta[index];
              return (
                <Reveal
                  key={item.key}
                  as="article"
                  delay={(index % 3) * 0.06}
                  className={cn(
                    "group scroll-mt-28",
                    index < 3 ? "lg:col-span-2" : "lg:col-span-3",
                    index === 4 && "sm:col-span-2",
                  )}
                >
                  <div id={meta.anchor} className="relative overflow-hidden">
                    <Photo
                      src={meta.image}
                      alt={item.alt}
                      className={cn(
                        "aspect-[4/3] w-full",
                        index === 4 && "sm:aspect-[8/3]",
                        index > 2 && "lg:aspect-[2/1]",
                      )}
                      sizes="(max-width: 640px) 100vw, 50vw"
                      imageClassName="transition-transform duration-[1100ms] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-gold-soft">
                        {item.tagline}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl leading-none text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-mist py-24 lg:py-32" id="campus">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow={homeCampus("eyebrow")}
              title={t("campus.title")}
              intro={homeCampus("intro")}
            />
          </Reveal>
          <CampusGrid />
        </div>
      </section>

      <div id="stallions" className="scroll-mt-28">
        <Stallions showCta={false} />
      </div>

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
