"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Baby,
  ClipboardCheck,
  GraduationCap,
  Plus,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type CardMeta = {
  href: string;
  image: string;
  icon: LucideIcon;
  chip: string;
  glow: string;
  back: string;
  ring: string;
};

const cardMeta: CardMeta[] = [
  {
    href: "/academics/early-years",
    image: "/images/early-childhood/early-childhood-02.jpeg",
    icon: Baby,
    chip: "bg-aqua text-navy",
    glow: "from-aqua/70",
    back: "bg-navy-deep",
    ring: "group-hover:ring-aqua/60",
  },
  {
    href: "/academics",
    image: "/images/elementary/elementary-06.jpeg",
    icon: GraduationCap,
    chip: "bg-lagoon text-white",
    glow: "from-lagoon/70",
    back: "bg-navy-deep",
    ring: "group-hover:ring-lagoon/60",
  },
  {
    href: "/admissions",
    image: "/images/middle-school/middle-school-01.jpeg",
    icon: ClipboardCheck,
    chip: "bg-pine text-white",
    glow: "from-pine/70",
    back: "bg-navy-deep",
    ring: "group-hover:ring-pine/60",
  },
];

type ExploreItem = {
  kicker: string;
  title: string;
  description: string;
  cta: string;
  alt: string;
};

function FlipCard({
  item,
  meta,
  index,
  flipLabel,
  flipHint,
  closeLabel,
}: {
  item: ExploreItem;
  meta: CardMeta;
  index: number;
  flipLabel: string;
  flipHint: string;
  closeLabel: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const reduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const frontButtonRef = useRef<HTMLButtonElement>(null);
  const showBack = flipped || hovered;
  const Icon = meta.icon;

  useEffect(() => {
    if (!flipped) return;
    const frame = window.requestAnimationFrame(() =>
      closeButtonRef.current?.focus(),
    );
    return () => window.cancelAnimationFrame(frame);
  }, [flipped]);

  const close = () => {
    setFlipped(false);
    setHovered(false);
    frontButtonRef.current?.focus();
  };

  return (
    <div
      className="group h-[24rem] [perspective:1400px] sm:h-[26rem]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: showBack ? 180 : 0 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
        }
      >
        <div
          aria-hidden={showBack}
          className={cn(
            "absolute inset-0 overflow-hidden rounded-[1.75rem] shadow-card ring-1 ring-transparent [backface-visibility:hidden]",
            meta.ring,
          )}
        >
          <Image
            src={meta.image}
            alt={item.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            quality={86}
            className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0 bg-gradient-to-tr via-transparent to-transparent opacity-45 mix-blend-soft-light",
              meta.glow,
            )}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/45 to-transparent"
          />

          <span className="pointer-events-none absolute right-5 top-5 inline-flex size-9 items-center justify-center rounded-full border border-white/30 bg-navy-deep/40 font-sans text-[0.58rem] font-bold text-white backdrop-blur-sm">
            0{index + 1}
          </span>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 text-white">
            <span
              className={cn(
                "mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-sans text-[0.56rem] font-bold uppercase tracking-[0.16em]",
                meta.chip,
              )}
            >
              <Icon aria-hidden="true" className="size-3.5" strokeWidth={2} />
              {item.kicker}
            </span>
            <h3 className="font-display text-[2rem] leading-[0.98] sm:text-[2.2rem]">
              {item.title}
            </h3>
            <span className="mt-4 inline-flex items-center gap-2 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-white/70">
              <Plus aria-hidden="true" className="size-3.5" strokeWidth={2} />
              {flipHint}
            </span>
          </div>

          <button
            ref={frontButtonRef}
            type="button"
            tabIndex={showBack ? -1 : 0}
            onClick={() => setFlipped(true)}
            aria-label={flipLabel}
            className="absolute inset-0 z-10 rounded-[1.75rem] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white/80"
          />
        </div>

        <div
          aria-hidden={!showBack}
          className={cn(
            "absolute inset-0 flex flex-col overflow-hidden rounded-[1.75rem] p-6 text-white shadow-card [backface-visibility:hidden] [transform:rotateY(180deg)]",
            meta.back,
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full border border-white/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-6 size-48 rounded-full border border-white/10"
          />

          <div className="relative flex items-center justify-between">
            <span
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-full",
                meta.chip,
              )}
            >
              <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              tabIndex={showBack ? 0 : -1}
              aria-label={closeLabel}
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/25 text-white/70 transition-colors hover:border-white hover:bg-white hover:text-navy-deep"
            >
              <RotateCcw
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.8}
              />
            </button>
          </div>

          <p className="relative mt-7 font-sans text-[0.56rem] font-bold uppercase tracking-[0.2em] text-white/55">
            {item.kicker}
          </p>
          <h3 className="relative mt-2 font-display text-[2rem] leading-[0.98]">
            {item.title}
          </h3>
          <p className="relative mt-4 text-sm leading-relaxed text-white/70">
            {item.description}
          </p>

          <div className="relative mt-auto pt-6">
            <ButtonLink
              href={meta.href}
              variant="outlineLight"
              size="sm"
              tabIndex={showBack ? 0 : -1}
            >
              {item.cta}
            </ButtonLink>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ExploreCards() {
  const t = useTranslations("Home.Explore");
  const items = t.raw("items") as ExploreItem[];

  return (
    <section
      id="explore"
      className="relative overflow-hidden bg-cream py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-aqua/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-sun/15 blur-3xl"
      />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            intro={t("intro")}
          />
          <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-navy/10 bg-white/70 px-3 py-1.5 text-[0.56rem] font-bold uppercase tracking-[0.16em] text-navy/70 lg:self-end">
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 text-teal-deep"
              strokeWidth={2}
            />
            {t("hint")}
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((item, index) => {
            const meta = cardMeta[index];
            if (!meta) return null;

            return (
              <FlipCard
                key={item.title}
                item={item}
                meta={meta}
                index={index}
                flipLabel={t("flipLabel", { title: item.title })}
                flipHint={t("flipHint")}
                closeLabel={t("closeLabel")}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
