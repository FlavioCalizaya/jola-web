import { getTranslations } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { getPublishedTestimonials } from "@/services/content";

import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { TestimonialCarousel } from "./TestimonialCarousel";

export async function Testimonials({ locale }: { locale: Locale }) {
  const t = await getTranslations("Home.Testimonials");
  const testimonials = await getPublishedTestimonials(locale);

  return (
    <section
      className="relative isolate overflow-hidden bg-navy-deep py-24 text-white lg:py-32"
      id="testimonials"
    >
      <Photo
        src="/images/elementary/elementary-20.jpeg"
        alt={t("title")}
        sizes="100vw"
        className="absolute inset-0 -z-20 h-full w-full"
        imageClassName="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-navy-deep/86"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 size-[28rem] rounded-full border border-white/[0.05]"
      />
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow text-gold-soft">{t("eyebrow")}</p>
            <h2 className="display-lg mt-5 text-white">{t("title")}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-sm text-sm leading-relaxed text-white/55">
              {t("intro")}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <TestimonialCarousel testimonials={testimonials} />
        </Reveal>
      </div>
    </section>
  );
}
