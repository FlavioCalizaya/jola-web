import { getTranslations } from "next-intl/server";

import { cn } from "@/lib/utils";

import { Reveal } from "../ui/Reveal";

const dotTones = ["bg-aqua", "bg-sun", "bg-coral", "bg-gold"];
const valueTones = [
  "text-aqua-soft",
  "text-sun",
  "text-coral-soft",
  "text-gold-soft",
];

export async function QuickFacts() {
  const t = await getTranslations("Home.Facts");
  const items = t.raw("items") as Array<{ value: string; label: string }>;

  return (
    <section className="border-b border-navy/10 bg-navy text-white">
      <div className="shell py-3">
        <p className="sr-only">{t("label")}</p>
        <dl className="grid grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
          {items.map((item, index) => (
            <Reveal
              key={`${item.value}-${index}`}
              delay={index * 0.07}
              y={14}
              className="relative flex flex-col px-4 py-7 text-center first:pl-0 last:pr-0 sm:px-6 lg:py-9"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 top-0 mx-auto h-1 w-9 rounded-full opacity-80",
                  dotTones[index % dotTones.length],
                )}
              />
              <dt className="order-2 mt-2 flex items-center justify-center gap-2 font-sans text-[0.58rem] font-bold uppercase tracking-[0.2em] text-white/50">
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full",
                    dotTones[index % dotTones.length],
                  )}
                />
                {item.label}
              </dt>
              <dd
                className={cn(
                  "order-1 font-display text-[2.4rem] leading-none lg:text-[3.1rem]",
                  valueTones[index % valueTones.length],
                )}
              >
                {item.value}
              </dd>
            </Reveal>
          ))}
        </dl>
        <p className="border-t border-white/10 py-3 text-center text-[0.62rem] leading-relaxed text-white/35">
          {t("footnote")}
        </p>
      </div>
    </section>
  );
}
