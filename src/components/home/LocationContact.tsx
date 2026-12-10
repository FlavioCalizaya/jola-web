import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { siteConfig, whatsappLink } from "@/lib/site";

import { WhatsAppIcon } from "../ui/SocialIcon";

export async function LocationContact() {
  const t = await getTranslations("Home.Location");

  type Detail = {
    icon: LucideIcon;
    label: string;
    value: string | null;
    href?: string | null;
    external?: boolean;
  };

  const details: Detail[] = [
    {
      icon: MapPin,
      label: t("addressTitle"),
      value: siteConfig.addressLine,
      href: siteConfig.mapUrl,
      external: true,
    },
    {
      icon: Phone,
      label: t("phoneTitle"),
      value: siteConfig.phone,
      href: siteConfig.phone
        ? `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`
        : null,
    },
    {
      icon: Clock,
      label: t("hoursTitle"),
      value: t("hours"),
    },
    {
      icon: Mail,
      label: t("emailTitle"),
      value: siteConfig.email,
      href: siteConfig.email ? `mailto:${siteConfig.email}` : null,
    },
    {
      icon: ArrowUpRight,
      label: t("admissionsTitle"),
      value: siteConfig.admissionsEmail,
      href: siteConfig.admissionsEmail
        ? `mailto:${siteConfig.admissionsEmail}`
        : null,
    },
  ].filter((item) => Boolean(item.value));

  return (
    <section id="location" className="bg-white py-20 lg:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <p className="eyebrow text-teal-deep">{t("eyebrow")}</p>
          <h2 className="display-md mt-4 text-navy">{t("title")}</h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-soft sm:text-base">
            {t("intro")}
          </p>

          <dl className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
            {details.map((item) => {
              const Icon = item.icon;
              const content = item.href ? (
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                  className="font-semibold text-navy transition-colors hover:text-teal"
                >
                  {item.value}
                </a>
              ) : (
                <span className="font-semibold text-navy">{item.value}</span>
              );

              return (
                <div
                  key={item.label}
                  className="grid gap-2 py-4 sm:grid-cols-[9.5rem_1fr] sm:items-start sm:gap-5"
                >
                  <dt className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink-soft">
                    <Icon
                      aria-hidden="true"
                      className="size-4 shrink-0 text-teal"
                      strokeWidth={1.7}
                    />
                    {item.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-ink-soft">
                    {content}
                  </dd>
                </div>
              );
            })}
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/admissions/book-a-visit"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-teal px-6 py-3 text-[0.64rem] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-teal-deep"
            >
              {t("visitCta")}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </Link>
            {whatsappLink() ? (
              <a
                href={whatsappLink() ?? "#"}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-navy/20 px-6 py-3 text-[0.64rem] font-bold uppercase tracking-[0.18em] text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
              >
                <WhatsAppIcon aria-hidden="true" className="size-4" />
                WhatsApp
              </a>
            ) : null}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-navy/10 bg-mist shadow-card">
          <iframe
            title={t("mapLabel")}
            src={siteConfig.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] w-full border-0"
            allowFullScreen
          />
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <p className="text-sm font-semibold text-navy">{t("mapTitle")}</p>
            <a
              href={siteConfig.mapUrl ?? "#"}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-teal-deep transition-colors hover:text-teal"
            >
              {t("directions")}
              <ExternalLink
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={1.8}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
