import { ArrowRight, Briefcase, Sparkles } from "lucide-react";
import Link from "next/link";
import { HeroMotionGraphic } from "@/components/home/HeroMotionGraphic";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  basePath: string;
  locale: string;
}

export async function HeroSection({ basePath }: HeroSectionProps) {
  const metrics = [
    { label: "Edge TTFB", value: "<100ms" },
    { label: "Cloud Uptime", value: "99.99%" },
    { label: "Commerce Scope", value: "DTC + B2B" },
    { label: "Architecture", value: "100% Headless" },
  ];

  return (
    <section>
      <HeroMotionGraphic>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7EC1F0]/30 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#CFE8FB]">
          <Sparkles className="size-3.5 text-[#7EC1F0]" />
          <span>VENDRA COMMERCE &middot; ENGINEERED BY LOURDES TECHLABS</span>
        </div>

        <h1 className="text-3xl font-black leading-[1.1] tracking-tight text-white sm:text-4xl xl:text-5xl">
          Modern Online Shopping &amp;{" "}
          <span className="bg-gradient-to-r from-[#7EC1F0] to-[#CFE8FB] bg-clip-text text-transparent">
            Business Solutions
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg md:mx-0">
          Engineered with precision by{" "}
          <strong className="text-white">Lourdes TechLabs</strong>. Delivering
          fast-loading websites, easy online shopping, solutions for both{" "}
          <strong className="text-white">DTC and B2B</strong> sales, AI-powered
          capabilities, and smooth, secure
          payments for customers worldwide.
        </p>
      </HeroMotionGraphic>

      <div className="border-b border-slate-200 bg-white">
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              asChild
              className="bg-[#2E86DE] px-6 font-semibold text-white shadow-lg shadow-black/20 hover:bg-[#0F6FC2]"
            >
              <Link href={`${basePath}/products`}>
                Explore Demo Catalog <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-slate-300 bg-white px-5 font-semibold text-[#0B1F3A] hover:bg-slate-100 hover:text-[#0B1F3A]"
            >
              <Link href={`${basePath}/wholesale`}>B2B Wholesale Portal</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-[#2E86DE]/40 bg-[#E8F1FA] px-5 font-semibold text-[#0B1F3A] hover:bg-[#CFE8FB] hover:text-[#0B1F3A]"
            >
              <Link href={`${basePath}/#solutions`}>
                <Briefcase className="mr-2 size-4" />
                Lourdes Techlabs Services
              </Link>
            </Button>
          </div>

          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-x-8 gap-y-5 border-t border-slate-200 pt-6 text-center sm:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-2xl">
                  {metric.value}
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
