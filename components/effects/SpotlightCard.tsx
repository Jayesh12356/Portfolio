"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ACTIVE_THEME } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  radius?: number;
  intensity?: number;
};

/**
 * Adds a subtle cursor-tracking radial spotlight overlay without triggering
 * React state updates on pointer movement.
 */
export function SpotlightCard({
  children,
  className,
  radius = 360,
  intensity = ACTIVE_THEME.effects.spotlightAlpha,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={cn("group/spot relative", className)}
      style={
        {
          "--spot-r": `${radius}px`,
          "--spot-alpha": intensity,
        } as React.CSSProperties
      }
    >
      {children}
      {!reduce && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
          style={{
            background:
              "radial-gradient(var(--spot-r) circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(var(--accent-rgb), var(--spot-alpha)), transparent 65%)",
          }}
        />
      )}
    </div>
  );
}
