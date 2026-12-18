import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { Photo } from "./Photo";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  alt,
  children,
  pageLabel,
  imagePosition,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  children?: React.ReactNode;
  pageLabel: string;
  /** Optional object-position class, for photos whose subject is off-centre. */
  imagePosition?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[52svh] items-end overflow-hidden bg-cream pb-14 pt-32 text-ink sm:min-h-[58svh] lg:pb-20 lg:pt-40">
      <Photo
        src={image}
        alt={alt}
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 h-full w-full"
        imageClassName={cn("object-cover", imagePosition)}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-white via-white/85 to-white/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-white/95 to-transparent"
      />
      <div className="shell">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-ink-soft/60">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-teal"
              >
                JOLA School
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-teal-deep">
              {pageLabel}
            </li>
          </ol>
        </nav>
        <p className="eyebrow mb-5 text-teal-deep">{eyebrow}</p>
        <h1 className="display-lg max-w-4xl text-navy">{title}</h1>
        <p className="body-lg mt-6 max-w-2xl text-ink-soft">{description}</p>
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
