"use client";

import React, {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export type Stop = { offset: number; color: string };

const VBW = 1271;
const VBH = 599;

// Approved IPSO Brand stops, floor (0) -> top (1) for WHITE/WARM-WHITE background:
// Smooth, vibrant, elegant gradient rising from the floor:
// Floor starts with rich, solid Primary Green (#1E5F2F) and Supporting Green (#72B164),
// providing a deep, solid foundation that guarantees crisp, WCAG AAA contrast for the white copyright text.
// Then transitions smoothly through warm Peach (#FBC8B4) -> Supporting Orange (#F58357) -> Primary Orange (#F26522)
// -> clean transparent falloff towards top of footer content.
export const IPSO_WHITE_FOOTER_STOPS: Stop[] = [
  { offset: 0, color: "#143D1F" },                        // Deep foundation green right at floor
  { offset: 0.12, color: "#1E5F2F" },                     // Primary Green (#1E5F2F) across copyright row
  { offset: 0.28, color: "#72B164" },                     // Supporting Green (#72B164)
  { offset: 0.48, color: "#FBC8B4" },                     // Smooth organic peach blend
  { offset: 0.68, color: "#F58357" },                     // Supporting Orange (#F58357)
  { offset: 0.86, color: "#F26522" },                     // Primary Orange crest (#F26522)
  { offset: 0.95, color: "rgba(242, 101, 34, 0.25)" },   // Soft upper halo
  { offset: 1.0, color: "rgba(242, 101, 34, 0)" },        // Clean transparent top falloff
];

// Height curve: a gentle power falloff giving the bell/pyramid-like rise
function bellHeights(n: number, peak: number, valley: number): number[] {
  const out: number[] = [];
  const mid = (n - 1) / 2;
  for (let i = 0; i < n; i++) {
    const t = mid === 0 ? 0 : Math.abs(i - mid) / mid; // 0 center -> 1 edge
    const eased = 1 - Math.pow(t, 1.24);
    out.push(peak * VBH * (valley + (1 - valley) * eased));
  }
  return out;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export interface RuixenGradientFooterProps {
  /** Footer content — links, wordmark, copyright — shown above the glow. */
  children?: ReactNode;
  /**
   * Height of the gradient band relative to footer height (e.g. "45%").
   */
  gradientHeight?: string;
  /** Number of gradient columns. */
  bars?: number;
  /** Subtle blur radius in SVG viewBox units (default 6). */
  blur?: number;
  /** Peak height as a fraction of the viewBox. */
  peak?: number;
  /** Edge height as a fraction of the peak (0..1). */
  valley?: number;
  /** Vertical gradient stops, floor (0) -> top (1). */
  stops?: Stop[];
  className?: string;
  style?: CSSProperties;
}

export const RuixenGradientFooter: React.FC<RuixenGradientFooterProps> = ({
  children,
  gradientHeight = "44%",
  bars = 13,
  blur = 6,
  peak = 0.94,
  valley = 0.44,
  stops = IPSO_WHITE_FOOTER_STOPS,
  className = "",
  style,
}) => {
  const uid = useId().replace(/:/g, "");
  const footerRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Respect user reduced-motion preference
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    const footer = footerRef.current;
    if (!footer) return;

    let ticking = false;
    const measure = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = footer.getBoundingClientRect();
          const winH = window.innerHeight;

          // When footer top enters viewport (rect.top <= winH), progress starts rising from 0.
          // Reaches full height (1) as user scrolls into the footer.
          const revealDistance = rect.height * 0.85;
          const entered = winH - rect.top;

          const p = clamp01(entered / revealDistance);
          setProgress(p);
          ticking = false;
        });
        ticking = true;
      }
    };

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const colW = VBW / bars;

  return (
    <footer
      ref={footerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ ...style }}
    >
      {/* Content Layer (Foreground - high contrast, stable, crisp) */}
      <div className="relative z-10">
        {children}
      </div>

      {/* 
        Scroll-Revealed Gradient Glow STRICTLY CLIPPED to Footer:
        - Positioned absolutely inside the overflow-hidden footer boundary.
        - NEVER leaks into preceding sections or fixed viewports.
        - Progressively rises from 0% scaleY up to 100% as the footer enters the viewport.
        - Softened with a restrained 6px Gaussian blur to eliminate vertical seams while keeping rich brand definition.
      */}
      <div
        ref={bandRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 select-none overflow-hidden"
        style={{
          height: gradientHeight,
          transformOrigin: "bottom",
          transform: `scaleY(${progress})`,
          opacity: progress > 0.01 ? 1 : 0,
          willChange: "transform, opacity",
          transition: "opacity 0.25s ease-out",
        }}
      >
        <svg
          style={{ height: "100%", width: "100%", display: "block" }}
          viewBox={`0 0 ${VBW} ${VBH}`}
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={`grad-${uid}`} x1="0" y1="1" x2="0" y2="0">
              {stops.map((s, i) => (
                <stop key={i} offset={s.offset} stopColor={s.color} />
              ))}
            </linearGradient>
            {/* Subtle, restrained blur to soften vertical seams without losing rich colour definition */}
            <filter
              id={`blur-${uid}`}
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation={blur} />
            </filter>
          </defs>
          {bellHeights(bars, peak, valley).map((barH, i) => (
            <g key={i} filter={`url(#blur-${uid})`}>
              <rect
                x={i * colW}
                y={VBH - barH}
                width={colW * 1.08}
                height={barH}
                fill={`url(#grad-${uid})`}
              />
            </g>
          ))}
        </svg>
      </div>
    </footer>
  );
};
