"use client";

import { ReactNode, useEffect, useRef } from "react";

interface StickyCardProps {
  /** CSS length at which a card that fits the viewport sticks. */
  top: string;
  className?: string;
  children: ReactNode;
}

/** Stacking card that scrolls to its own bottom edge before sticking when it is taller than the viewport, leaving room for the floating assistant button. */
export default function StickyCard({ top, className = "", children }: StickyCardProps) {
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
      className={`sticky z-10 ${className}`}
      style={{ top: `min(${top}, calc(100svh - var(--card-height, 0px) - 6rem))` }}
    >
      {children}
    </div>
  );
}
