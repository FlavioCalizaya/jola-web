import { getTranslations } from "next-intl/server";

import { HeroSlider, type HeroSlide } from "./HeroSlider";

const slideMeta = [
  {
    image: "/images/site/P1030123-MIN.jpg",
    href: "/about",
    position: "object-[center_42%]",
  },
  {
    image: "/images/site/P1030388-MIN.jpg",
    href: "/academics/steam",
    position: "object-center",
  },
  {
    image: "/images/site/P1030301-MIN.jpg",
    href: "/academics/arts",
    position: "object-center",
  },
  {
    image: "/images/site/P1030293-MIN.jpg",
    href: "/admissions/book-a-visit",
    position: "object-center",
  },
] as const;

export async function Hero() {
  const t = await getTranslations("Home.Hero");
  const common = await getTranslations("Common");

  const copy = t.raw("slides") as Array<{
    eyebrow: string;
    title: string;
    accent: string;
    description: string;
    cta: string;
    alt: string;
  }>;

  const slides: HeroSlide[] = slideMeta.map((meta, index) => ({
    ...meta,
    ...copy[index],
  }));

  return (
    <HeroSlider
      slides={slides}
      labels={{
        region: t("region"),
        scroll: t("scroll"),
        trust: t("trust"),
        mascot: t("mascot"),
        of: t("of"),
        previous: t("previous"),
        next: t("next"),
        pause: t("pause"),
        play: t("play"),
        slideLabel: t.raw("slideLabel") as string,
        announce: t.raw("announce") as string,
        visit: common("bookVisit"),
      }}
    />
  );
}
