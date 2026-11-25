interface VendraLogoProps {
  className?: string;
  variant?: "default" | "white" | "dark";
  showSubtitle?: boolean;
  subtitleLayout?: "stacked" | "inline";
  size?: "sm" | "md" | "lg" | "xl";
}

export function VendraLogo({
  className = "",
  variant = "default",
  showSubtitle = true,
  subtitleLayout = "stacked",
  size = "md",
}: VendraLogoProps) {
  const isWhite = variant === "white";
  const inlineSubtitle = subtitleLayout === "inline";

  const sizeStyles = {
    sm: { icon: "w-6 h-6", title: "text-base", sub: "text-[8px]" },
    md: { icon: "w-8 h-8", title: "text-xl", sub: "text-[9px]" },
    lg: { icon: "w-10 h-10", title: "text-2xl", sub: "text-[10px]" },
    xl: { icon: "w-11 h-11", title: "text-3xl", sub: "text-[9px]" },
  }[size];

  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
    >
      {/* High-tech Geometric Monogram V */}
      <svg
        className={`${sizeStyles.icon} shrink-0 transition-transform duration-300 group-hover:scale-105 ${inlineSubtitle ? "hidden sm:block" : ""}`}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="vendra-grad-1"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#0B1F3A" />
            <stop offset="50%" stopColor="#1E3A61" />
            <stop offset="100%" stopColor="#0B1F3A" />
          </linearGradient>
          <linearGradient
            id="vendra-grad-2"
            x1="100%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#7EC1F0" />
            <stop offset="50%" stopColor="#2E86DE" />
            <stop offset="100%" stopColor="#0F6FC2" />
          </linearGradient>
          <linearGradient
            id="vendra-accent"
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#CFE8FB" />
            <stop offset="100%" stopColor="#7EC1F0" />
          </linearGradient>
        </defs>

        {/* Left Wing */}
        <path
          d="M6 8 L18 34 C19 36 21 36 22 34 L27 22 L17 14 L6 8 Z"
          fill="url(#vendra-grad-1)"
        />
        {/* Right Wing */}
        <path
          d="M34 8 L22 34 C21 36 19 36 18 34 L21 26 L30 14 L34 8 Z"
          fill="url(#vendra-grad-2)"
        />
        {/* Core Apex Facet */}
        <polygon
          points="20,12 25,20 20,29 15,20"
          fill="url(#vendra-accent)"
          opacity="0.95"
        />
      </svg>

      {/* Brand & Subtitle Lockup */}
      <div
        className={
          inlineSubtitle
            ? "flex flex-row items-baseline gap-1.5 whitespace-nowrap sm:gap-2"
            : "flex flex-col leading-tight"
        }
      >
        <span
          className={`font-black tracking-wider uppercase font-sans ${sizeStyles.title} ${inlineSubtitle ? "text-xl sm:text-3xl" : ""} ${
            isWhite ? "text-white" : "text-slate-900"
          }`}
        >
          VENDRA
        </span>
        {showSubtitle && (
          <span
            className={`font-bold tracking-widest uppercase ${sizeStyles.sub} ${inlineSubtitle ? "text-[7px] tracking-normal sm:text-[9px] sm:tracking-widest" : ""} ${
              inlineSubtitle ? "text-white" : isWhite ? "text-indigo-300" : "text-indigo-600"
            }`}
          >
            BY LOURDES TECHLABS
          </span>
        )}
      </div>
    </div>
  );
}
