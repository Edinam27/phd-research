import { BookOpenCheck } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * The Kadi logo mark — the same artwork as the favicon (public/favicon-32x32.png),
 * used everywhere the brand mark appears: site header/footer, the app sidebar,
 * auth screens, the blog author block and the install prompt.
 *
 * The favicon is square artwork on the brand cobalt, so it drops into any of
 * the rounded-sm chrome slots the old "K" text mark occupied. `rounded-sm`
 * matches the favicon's own corner radius; bump `rounded` sizes down if the
 * artwork ever changes shape.
 *
 * `fallback` renders the legacy serif-K placeholder when the image is
 * unavailable (e.g. offline PWA before cache) — same footprint, so layout
 * never shifts.
 */
const SIZES = {
  sm: { box: "size-6", img: 24 },
  md: { box: "size-8", img: 32 },
  lg: { box: "size-9", img: 36 },
} as const;

export type LogoProps = {
  size?: keyof typeof SIZES;
  className?: string;
  /** Show the serif-K placeholder instead of the image (used where a dark backdrop already exists). */
  fallback?: boolean;
};

export function Logo({ size = "md", className, fallback = false }: LogoProps) {
  const s = SIZES[size];
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center overflow-hidden rounded-sm bg-accent",
        s.box,
        className,
      )}
      aria-hidden
    >
      {fallback ? (
        <BookOpenCheck className={cn("text-white", s.box === "size-6" ? "size-3.5" : "size-4")} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- tiny static brand asset; next/image adds nothing here
        <img
          src="/favicon-32x32.png"
          alt=""
          width={s.img}
          height={s.img}
          className="size-full object-cover"
          draggable={false}
        />
      )}
    </span>
  );
}
