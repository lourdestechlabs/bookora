import { CreditCard, Gift, Percent, ShoppingBag, ShoppingCart } from "lucide-react";
import type { ReactNode } from "react";

interface HeroMotionGraphicProps {
  children: ReactNode;
}

/** Full-width animated hero stage with its marketing copy embedded beside the motion. */
export function HeroMotionGraphic({ children }: HeroMotionGraphicProps) {
  return (
    <div className="hero-motion relative isolate w-full overflow-hidden bg-[#0B1F3A] text-white">
      <div className="hero-motion-grid absolute inset-0 opacity-30" />
      <div className="absolute -right-20 -top-24 size-[32rem] rounded-full bg-[#2E86DE]/30 blur-3xl" />
      <div className="absolute -bottom-40 left-[22%] size-[30rem] rounded-full bg-[#7EC1F0]/15 blur-3xl" />

      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden text-[#234B78]/14"
        aria-hidden="true"
      >
        <ShoppingBag className="absolute left-[2%] top-[9%] size-24 -rotate-12 drop-shadow-[0_0_14px_rgba(35,75,120,0.16)] sm:size-32 lg:size-48" strokeWidth={0.9} />
        <ShoppingCart className="absolute left-[39%] top-[5%] size-20 rotate-12 drop-shadow-[0_0_14px_rgba(35,75,120,0.16)] sm:size-28 lg:size-40" strokeWidth={0.9} />
        <Gift className="absolute right-[4%] top-[8%] size-24 rotate-12 drop-shadow-[0_0_14px_rgba(35,75,120,0.16)] sm:size-32 lg:size-48" strokeWidth={0.9} />
        <ShoppingCart className="absolute left-[8%] bottom-[5%] size-24 rotate-6 drop-shadow-[0_0_14px_rgba(35,75,120,0.16)] sm:size-32 lg:size-48" strokeWidth={0.9} />
        <Gift className="absolute right-[4%] bottom-[4%] size-24 -rotate-6 drop-shadow-[0_0_14px_rgba(35,75,120,0.16)] sm:size-32 lg:size-48" strokeWidth={0.9} />
        <ShoppingBag className="absolute left-[25%] top-[2%] size-20 rotate-6 drop-shadow-[0_0_14px_rgba(35,75,120,0.16)] sm:size-28 lg:size-40" strokeWidth={0.9} />
        <ShoppingBag className="absolute right-[25%] bottom-[2%] size-20 -rotate-6 drop-shadow-[0_0_14px_rgba(35,75,120,0.16)] sm:size-28 lg:size-40" strokeWidth={0.9} />
      </div>

      <div className="container relative z-10 mx-auto grid min-h-[460px] items-center gap-6 px-4 py-8 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:gap-8 lg:min-h-[480px] lg:px-8 lg:py-8">
        <div className="hero-motion-copy relative z-10 text-center md:text-left">
          {children}
        </div>

        <div className="hero-motion-scene relative mx-auto aspect-[1.28] min-h-[260px] w-full max-w-[560px] sm:aspect-[1.5] sm:min-h-[300px] md:min-h-[340px] md:max-w-none">
          <div className="absolute left-1/2 top-1/2 size-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2E86DE]/15 blur-3xl" />
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            viewBox="0 0 500 340"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <path
                id="hero-bird-caption-path"
                d="M250 20 A220 150 0 1 1 249.9 20 A220 150 0 1 1 250 20"
              />
            </defs>
            <g className="hero-orbit-text">
              <text
                fill="#CFE8FB"
                fontSize="10"
                fontWeight="700"
                letterSpacing="2.2"
              >
                <textPath href="#hero-bird-caption-path">
                  GOOD THINGS ARE ON THE WAY · GOOD THINGS ARE ON THE WAY ·
                </textPath>
              </text>
            </g>
          </svg>

          <div className="hero-bird-flight absolute left-[25%] top-[27%] h-36 w-48 sm:left-[28%] sm:top-[25%] sm:h-44 sm:w-56">
            <svg viewBox="0 0 180 112" className="h-full w-full overflow-visible">
              <defs>
                <linearGradient id="hero-bird-blue" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#7EC1F0" />
                  <stop offset="1" stopColor="#2E86DE" />
                </linearGradient>
              </defs>
              <path d="M49 57 16 40l14 25-19 9 37-3Z" fill="#7EC1F0" />
              <path d="m50 61-27 3 19 12 16-9Z" fill="#2E86DE" />
              <path
                d="M43 56c13-21 40-31 67-22 15 5 24 14 30 24-16-4-27-1-35 8-12 14-31 20-48 13-8-4-13-11-14-23Z"
                fill="url(#hero-bird-blue)"
              />
              <circle cx="137" cy="39" r="21" fill="#7EC1F0" />
              <path d="m155 37 20 8-20 7Z" fill="#CFE8FB" />
              <circle cx="144" cy="34" r="2.7" fill="#0B1F3A" />
              <path
                className="hero-bird-wing"
                d="M74 49C61 22 76 5 106 7c-10 12-12 26-5 40-10-4-18-3-27 2Z"
                fill="#CFE8FB"
              />
              <path d="M47 81c12 6 27 7 39 2l-5 13-14-5-11 11-3-15-13 3Z" fill="#2E86DE" />
            </svg>
            <span className="hero-cart-rope absolute left-[45%] top-[66%] h-12 border-l-2 border-dashed border-[#CFE8FB]/80 sm:h-14" />
            <span className="hero-bird-cart absolute left-[31%] top-[77%] flex size-[4.2rem] items-center justify-center rounded-2xl border border-white/20 bg-white text-[#0B1F3A] shadow-xl sm:size-[4.75rem]">
              <ShoppingCart className="size-8 sm:size-9" strokeWidth={1.8} />
              <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-[#2E86DE] text-[10px] font-bold text-white ring-4 ring-[#0B1F3A]">
                3
              </span>
            </span>
          </div>

          <div className="hero-cloud hero-cloud-one absolute left-[8%] top-[37%] h-5 w-16 rounded-full bg-white/10 blur-[1px] sm:left-[10%] sm:h-6 sm:w-20" />
          <div className="hero-cloud hero-cloud-two absolute right-[8%] top-[62%] h-4 w-12 rounded-full bg-[#7EC1F0]/20 blur-[1px] sm:right-[10%] sm:h-5 sm:w-16" />

        </div>
      </div>
    </div>
  );
}
