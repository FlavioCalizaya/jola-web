"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type HeroSlide = {
  image: string;
  href: string;
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  cta: string;
  alt: string;
  position?: string;
};

export type HeroLabels = {
  region: string;
  scroll: string;
  trust: string;
  mascot: string;
  of: string;
  previous: string;
  next: string;
  pause: string;
  play: string;
  slideLabel: string;
  announce: string;
  visit: string;
};

const AUTOPLAY_MS = 4000;

const STEAM_LETTERS = [
  { key: "S", src: "/images/site/S-min.png" },
  { key: "T", src: "/images/site/T-min.png" },
  { key: "E", src: "/images/site/E-min.png" },
  { key: "A", src: "/images/site/A-min.png" },
  { key: "M", src: "/images/site/M-min.png" },
] as const;

function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export function HeroSlider({
  slides,
  labels,
}: {
  slides: HeroSlide[];
  labels: HeroLabels;
}) {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [pageHidden, setPageHidden] = useState(false);
  const touchStart = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  const total = slides.length;
  const current = slides[index] ?? slides[0];
  const playing = userPaused === null ? !reduceMotion : !userPaused;
  const running = playing && !pageHidden && total > 1;

  useEffect(() => {
    if (!running) return;

    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % total);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(id);
  }, [index, running, total]);

  useEffect(() => {
    const onVisibilityChange = () => setPageHidden(document.hidden);

    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  if (!current) return null;

  const go = (direction: 1 | -1) => {
    setIndex((value) => (value + direction + total) % total);
  };

  const position = index + 1;

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.region}
      className="relative isolate flex min-h-[92svh] flex-col overflow-hidden bg-cream text-ink lg:min-h-[100svh]"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        }
      }}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const end = event.changedTouches[0]?.clientX ?? touchStart.current;
        const delta = end - touchStart.current;
        if (Math.abs(delta) > 48) go(delta > 0 ? -1 : 1);
        touchStart.current = null;
      }}
    >
      {slides.map((slide, slideIndex) => {
        const isActive = slideIndex === index;
        // Alternate between a slow zoom-out and a slow zoom-in so each slide
        // feels like the old Revolution Slider pan/zoom banner.
        const zoomOut = slideIndex % 2 === 0;

        return (
          <motion.div
            key={slide.image}
            aria-hidden={!isActive}
            className="absolute inset-0 -z-20 overflow-hidden"
            initial={false}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration: reduceMotion ? 0 : 1.1, ease: "easeOut" }}
          >
            <motion.div
              className="absolute inset-0"
              initial={
                reduceMotion
                  ? false
                  : {
                      scale: zoomOut ? 1.14 : 1,
                      x: zoomOut ? "-1%" : "1%",
                    }
              }
              animate={
                reduceMotion
                  ? { scale: 1, x: "0%" }
                  : isActive
                    ? { scale: zoomOut ? 1 : 1.12, x: "0%" }
                    : {
                        scale: zoomOut ? 1.14 : 1,
                        x: zoomOut ? "-1%" : "1%",
                      }
              }
              transition={{
                duration: reduceMotion ? 0 : (AUTOPLAY_MS + 800) / 1000,
                ease: "linear",
              }}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={slideIndex === 0}
                sizes="100vw"
                quality={88}
                className={cn(
                  "object-cover",
                  slide.position ?? "object-[center_45%]",
                )}
              />
            </motion.div>
          </motion.div>
        );
      })}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-white via-white/85 to-white/15 sm:via-white/70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-white/90 to-transparent"
      />

      <div className="shell relative flex flex-1 flex-col justify-end pb-24 pt-32 sm:pb-10 lg:pt-40">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <motion.div
            key={`copy-${index}`}
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <p className="eyebrow text-teal-deep">{current.eyebrow}</p>
            <h1 className="mt-6 font-display text-[clamp(2.15rem,5.6vw,4.6rem)] leading-[1.02] tracking-[-0.01em] text-navy">
              {current.title}{" "}
              <span className="text-teal">{current.accent}</span>
            </h1>
            <p className="body-lg mt-6 max-w-xl text-ink-soft">
              {current.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={current.href}
                className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-teal px-8 py-4 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white shadow-[0_14px_34px_-18px_rgba(43,108,176,0.9)] transition-all duration-300 hover:bg-teal-deep"
              >
                {current.cta}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </Link>
              {current.href !== "/admissions/book-a-visit" && (
                <Link
                  href="/admissions/book-a-visit"
                  className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-full border border-navy/25 px-8 py-4 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-navy transition-all duration-300 hover:border-navy hover:bg-navy hover:text-white"
                >
                  {labels.visit}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </Link>
              )}
            </div>

            <p className="mt-8 flex items-center gap-3 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-navy/55">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-aqua"
              />
              {labels.trust}
            </p>
          </motion.div>

          <div className="hidden flex-col items-end gap-4 lg:flex">
            <div className="jola-float flex items-center gap-3 rounded-full border border-navy/10 bg-white py-2 pl-2 pr-5 shadow-[0_24px_50px_-24px_rgba(2,27,85,0.45)]">
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-white">
                <Image
                  src="/images/site/cabeza.png"
                  alt=""
                  width={1168}
                  height={668}
                  className="h-12 w-auto"
                />
              </span>
              <span className="font-display text-xl italic leading-none text-navy">
                {labels.mascot}
              </span>
            </div>
            <p
              aria-hidden="true"
              className="font-sans text-[0.62rem] font-bold tracking-[0.28em] text-navy/55"
            >
              {String(position).padStart(2, "0")}{" "}
              <span className="text-navy/25">{labels.of}</span>{" "}
              {String(total).padStart(2, "0")}
            </p>
          </div>
        </div>

        <motion.div
          key={`steam-${index}`}
          aria-hidden="true"
          style={{ perspective: 900 }}
          className="mt-7 flex items-end gap-1.5 sm:gap-2.5"
        >
          {STEAM_LETTERS.map((letter, letterIndex) => (
            <motion.span
              key={letter.key}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, rotateY: 360, scale: 0.85 }
              }
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.18 + letterIndex * 0.24,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              className="block"
            >
              <Image
                src={letter.src}
                alt=""
                width={900}
                height={1095}
                sizes="(max-width: 640px) 52px, 112px"
                className="h-[clamp(3rem,9vw,7rem)] w-auto drop-shadow-[0_10px_18px_rgba(2,27,85,0.16)]"
              />
            </motion.span>
          ))}
        </motion.div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-navy/12 pt-5">
          <div className="flex items-center gap-1">
            {slides.map((slide, slideIndex) => {
              const isActive = slideIndex === index;
              return (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setIndex(slideIndex)}
                  aria-label={fill(labels.slideLabel, {
                    index: slideIndex + 1,
                    total,
                  })}
                  aria-current={isActive ? "true" : undefined}
                  className="group/dot flex h-9 items-center px-1.5"
                >
                  <span
                    className={cn(
                      "relative block overflow-hidden rounded-full transition-all duration-500",
                      isActive
                        ? "h-1.5 w-14 bg-navy/20"
                        : "size-2.5 bg-navy/30 group-hover/dot:bg-navy/60",
                    )}
                  >
                    {isActive && (
                      <span
                        key={`${index}-progress`}
                        data-paused={!running}
                        style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                        className="hero-progress absolute inset-0 rounded-full bg-teal"
                      />
                    )}
                  </span>
                </button>
              );
            })}
            <span className="ml-2 hidden font-sans text-[0.6rem] font-bold tracking-[0.22em] text-navy/45 sm:inline">
              {String(position).padStart(2, "0")}{" "}
              <span className="text-navy/25">/</span>{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-3 hidden items-center gap-2 text-[0.56rem] font-bold uppercase tracking-[0.18em] text-navy/50 xl:flex">
              {labels.scroll}
              <ArrowDown
                aria-hidden="true"
                className="size-3.5 animate-bounce"
                strokeWidth={1.8}
              />
            </span>
            <button
              type="button"
              onClick={() => setUserPaused(!playing)}
              aria-label={playing ? labels.pause : labels.play}
              className="inline-flex size-10 items-center justify-center rounded-full border border-navy/20 bg-white/70 text-navy/70 backdrop-blur-sm transition-colors hover:border-teal hover:bg-teal hover:text-white"
            >
              {playing ? (
                <Pause
                  aria-hidden="true"
                  className="size-3.5 fill-current"
                  strokeWidth={1.8}
                />
              ) : (
                <Play
                  aria-hidden="true"
                  className="ml-0.5 size-3.5 fill-current"
                  strokeWidth={1.8}
                />
              )}
            </button>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={labels.previous}
              className="inline-flex size-10 items-center justify-center rounded-full border border-navy/20 bg-white/70 text-navy/70 backdrop-blur-sm transition-colors hover:border-teal hover:bg-teal hover:text-white"
            >
              <ArrowLeft
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.8}
              />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={labels.next}
              className="inline-flex size-10 items-center justify-center rounded-full border border-navy/20 bg-white/70 text-navy/70 backdrop-blur-sm transition-colors hover:border-teal hover:bg-teal hover:text-white"
            >
              <ArrowRight
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.8}
              />
            </button>
          </div>
        </div>

        <p
          className="sr-only"
          aria-live={running ? "off" : "polite"}
          aria-atomic="true"
        >
          {fill(labels.announce, {
            index: position,
            total,
            title: current.title,
          })}
        </p>
      </div>
    </section>
  );
}
