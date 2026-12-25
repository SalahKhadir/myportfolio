"use client";

import { ReactNode, useEffect, useRef } from "react";

interface StickyCardProps {
  /** CSS length at which a card that fits the viewport sticks. */
  top: string;
  /** Space kept below a card taller than the viewport, for the floating assistant button. */
  gap?: string;
  className?: string;
  children: ReactNode;
}

/** Sticky block that scrolls to its own bottom edge before sticking when it is taller than the viewport, so nothing in it gets covered. */
export default function StickyCard({ top, gap = "6rem", className = "", children }: StickyCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = ref.current;
    if (!card) return;
    const observer = new ResizeObserver(() => {
      card.style.setProperty("--card-height", `${card.offsetHeight}px`);
    });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`sticky ${className}`}
      style={{ top: `min(${top}, calc(100svh - var(--card-height, 0px) - ${gap}))` }}
    >
      {children}
    </div>
  );
}
