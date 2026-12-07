import Image from "next/image";

import { cn } from "@/lib/utils";

export function Logo({
  tone = "dark",
  className,
  compact = false,
  priority = false,
}: {
  tone?: "dark" | "light";
  className?: string;
  compact?: boolean;
  priority?: boolean;
}) {
  return (
    <span
      className={cn("inline-flex items-center", className)}
      aria-hidden="true"
    >
      <Image
        src="/logo.png"
        alt=""
        width={883}
        height={955}
        priority={priority}
        sizes={compact ? "44px" : "(max-width: 1024px) 56px, 64px"}
        className={cn(
          "w-auto select-none object-contain",
          compact ? "h-11" : "h-14 sm:h-16 lg:h-[4.5rem]",
          tone === "light" && "drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]",
        )}
      />
    </span>
  );
}
