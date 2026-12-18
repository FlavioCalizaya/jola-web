import { BookOpen, Baby, GraduationCap, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type CardMeta = {
  href: string;
  image: string;
  position: string;
  icon: LucideIcon;
  chip: string;
  glow: string;
  ring: string;
};

const cardMeta: CardMeta[] = [
  {
    href: "/academics/early-years",
    image: "/images/explore/little-explorers.jpeg",
    position: "object-center",
    icon: Baby,
    chip: "bg-aqua text-navy",
    glow: "from-aqua/70",
    ring: "hover:ring-aqua/60",
  },
  {
    href: "/academics",
    image: "/images/explore/minds-that-grow.jpeg",
    position: "object-[center_40%]",
    icon: BookOpen,
    chip: "bg-lagoon text-white",
    glow: "from-lagoon/70",
    ring: "hover:ring-lagoon/60",
  },
  {
    href: "/academics/high-school",
    image: "/images/explore/final-chapter.jpeg",
    position: "object-[center_65%]",
    icon: GraduationCap,
    chip: "bg-pine text-white",
    glow: "from-pine/70",
    ring: "hover:ring-pine/60",
  },
];

type ExploreItem = {
  kicker: string;
  title: string;
  alt: string;
};

function ExploreCard({
  item,
  meta,
  index,
}: {
  item: ExploreItem;
  meta: CardMeta;
  index: number;
}) {
  const Icon = meta.icon;

  return (
    <Link
      href={meta.href}
      className={cn(
        "group relative block h-[24rem] overflow-hidden rounded-[1.75rem] shadow-card ring-1 ring-transparent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal sm:h-[26rem]",
        meta.ring,
      )}
    >
      <Image
        src={meta.image}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        quality={86}
        className={cn(
          "object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105",
          meta.position,
        )}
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

      <span
        aria-hidden="true"
        className="absolute right-5 top-5 inline-flex size-9 items-center justify-center rounded-full border border-white/30 bg-navy-deep/40 font-sans text-[0.58rem] font-bold text-white backdrop-blur-sm"
      >
        0{index + 1}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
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
      </div>
    </Link>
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
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((item, index) => {
            const meta = cardMeta[index];
            if (!meta) return null;

            return (
              <ExploreCard
                key={item.title}
                item={item}
                meta={meta}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
