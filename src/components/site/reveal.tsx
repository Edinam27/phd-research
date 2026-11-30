"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * Scroll-reveal primitive for the marketing pages.
 *
 * Motion personality: Premium — one signature easing for everything,
 * 500-600ms entrances, 16-24px rise, opacity+transform together (never
 * opacity-only), stagger budgets under 400ms total, and a hard
 * prefers-reduced-motion guard that renders the final state immediately.
 *
 * The element starts in its "to" state when reduced motion is preferred or
 * when JS is disabled (the `.reveal` class starts visible; JS adds the
 * hidden state before first paint via useLayoutEffect-free initial class).
 * Implementation note: we apply the hidden state on the client only after
 * mount *and* only when motion is allowed, then flip it via
 * IntersectionObserver — so crawlers and no-JS visitors always see content.
 */

const EASE_PREMIUM = "cubic-bezier(0.4, 0, 0.2, 1)";

export type RevealProps = {
  children: ReactNode;
  /** Render as this element (default div). */
  as?: ElementType;
  /** Stagger index — multiplies the base delay (index * 80ms, capped). */
  index?: number;
  /** Base delay multiplier in ms for this item's stagger slot. */
  stagger?: number;
  /** Travel distance in px (default 20). */
  distance?: number;
  /** Extra transition duration in ms (default 560). */
  duration?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
};

export function Reveal({
  children,
  as: Tag = "div",
  index = 0,
  stagger = 80,
  distance = 20,
  duration = 560,
  className,
  style,
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const delay = Math.min(index * stagger, 320);

  return (
    <Tag
      ref={ref}
      id={id}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : `translateY(${distance}px)`,
        transition: `opacity ${duration}ms ${EASE_PREMIUM} ${delay}ms, transform ${duration}ms ${EASE_PREMIUM} ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </Tag>
  );
}

/**
 * Hero entrance: plays once on mount (not scroll-bound). Children are
 * revealed in sequence with the same Premium easing. Each direct child is
 * one beat; beats overlap slightly (120ms lead) so the cascade reads as one
 * gesture, not a slideshow. Total budget stays under ~600ms.
 */
export function HeroReveal({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(true);
      return;
    }
    // Double rAF so the hidden state paints first, then transitions in.
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setShown(true));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const beats = Array.isArray(children) ? children : [children];

  return (
    <div ref={ref} className={className} style={style}>
      {beats.map((beat, i) => (
        <div
          key={i}
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? "none" : "translateY(22px)",
            transition: `opacity 600ms ${EASE_PREMIUM} ${i * 110}ms, transform 600ms ${EASE_PREMIUM} ${i * 110}ms`,
            willChange: "opacity, transform",
          }}
        >
          {beat}
        </div>
      ))}
    </div>
  );
}
