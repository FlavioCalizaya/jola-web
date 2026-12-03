import Image from "next/image";

import { cn } from "@/lib/utils";

type PhotoProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  overlay?: React.ReactNode;
};

export function Photo({
  src,
  alt,
  className,
  imageClassName,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  overlay,
}: PhotoProps) {
  return (
    <div
      className={cn(
        "group/photo relative isolate overflow-hidden bg-navy/10",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={86}
        className={cn(
          "object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/photo:scale-[1.025]",
          imageClassName,
        )}
      />
      {overlay}
    </div>
  );
}
