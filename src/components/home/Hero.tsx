import { getTranslations } from "next-intl/server";

import { HeroSlider, type HeroSlide } from "./HeroSlider";

const slideMeta = [
  {
    image: "/images/elementary/elementary-03.jpeg",
    href: "/about",
    position: "object-[center_42%]",
  },
  {
    image: "/images/steam/steam-03.jpeg",
    href: "/academics/steam",
    position: "object-center",
  },
  {
    image: "/images/high-school/high-school-13.jpeg",
    href: "/academics/arts",
    position: "object-center",
  },
  {
    image: "/images/early-childhood/early-childhood-03.jpeg",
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
