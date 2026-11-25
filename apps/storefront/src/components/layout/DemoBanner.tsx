import Link from "next/link";

interface DemoBannerProps {
  basePath?: string;
}

export function DemoBanner({ basePath = "" }: DemoBannerProps) {
  return (
    <aside
      aria-label="Demo announcement"
      className="bg-slate-950 text-white text-xs py-2 px-4 border-b border-indigo-900/40 relative z-30"
    >
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 uppercase tracking-wider">
            Live Showcase
          </span>
          <span className="text-slate-200">
            <strong>Vendra Enterprise Commerce Suite</strong> — Engineered &amp;
            Customized by{" "}
            <span className="text-indigo-300 font-semibold">
              Lourdes Techlabs
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px] shrink-0">
          <Link
            href={`${basePath}/#solutions`}
            className="text-indigo-300 hover:text-white underline underline-offset-2 transition-colors font-medium"
          >
            Engineering Capabilities &rarr;
          </Link>
          <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
            •
          </span>
          <Link
            href={`${basePath}/#contact-lourdes`}
            className="text-slate-300 hover:text-white font-medium transition-colors"
          >
            Book Strategy Call
          </Link>
        </div>
      </div>
    </aside>
  );
}
