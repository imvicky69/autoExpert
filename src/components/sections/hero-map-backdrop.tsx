import { cn } from "@/lib/cn";

export interface HeroMapBackdropProps {
  className?: string;
}

/**
 * Subtle monochrome Varanasi street & Ganga-bend schematic backdrop behind the hero vehicle.
 */
export function HeroMapBackdrop({ className }: HeroMapBackdropProps) {
  return (
    <svg
      viewBox="0 0 680 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Subtle arterial road network */}
      <g className="stroke-border" strokeWidth="1.25">
        <path d="M40 76 L260 120 L480 62 L660 112" />
        <path d="M20 198 L210 176 L390 218 L660 170" />
        <path d="M110 340 L290 250 L495 290 L650 252" />
        <path d="M168 18 L196 178 L142 385" />
        <path d="M356 16 L332 204 L384 398" />
        <path d="M532 12 L494 216 L544 396" />
        <path d="M84 128 L344 58 L596 168" strokeDasharray="4 6" />
      </g>

      {/* Subtle crescent river curve inspired by Varanasi's Ganga arc */}
      <path
        d="M520 398 C578 308, 608 214, 592 84"
        className="stroke-border"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Minimal map pin rings */}
      <g className="stroke-muted" strokeWidth="1.75" opacity="0.5">
        <circle cx="196" cy="96" r="5" className="fill-background" />
        <circle cx="348" cy="144" r="5" className="fill-background" />
        <circle cx="496" cy="92" r="5" className="fill-background" />
        <circle cx="242" cy="248" r="5" className="fill-background" />
        <circle cx="526" cy="192" r="5" className="fill-background" />
      </g>

      {/* Active Varanasi hub pin in restrained brand accent */}
      <g transform="translate(388 118)">
        <circle cx="0" cy="0" r="10" className="fill-accent" opacity="0.12" />
        <path
          d="M-6 2 L8 -6 L2 8 L0 2 Z"
          className="fill-foreground"
        />
      </g>
    </svg>
  );
}
