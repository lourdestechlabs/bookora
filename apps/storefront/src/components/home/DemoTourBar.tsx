import { Cpu, Globe2, Layers, ShoppingBag, Zap } from "lucide-react";
import Link from "next/link";

interface DemoTourBarProps {
  basePath: string;
}

export function DemoTourBar({ basePath }: DemoTourBarProps) {
  const steps = [
    {
      icon: ShoppingBag,
      title: "Interactive Catalog",
      desc: "Instant search, filter & responsive cards",
      link: `${basePath}/products`,
    },
    {
      icon: Globe2,
      title: "Multi-Market Ready",
      desc: "Localized currencies & tax engines",
      link: `${basePath}/products`,
    },
    {
      icon: Layers,
      title: "B2B Wholesale Portal",
      desc: "Tiered pricing & bulk SKU checkout",
      link: `${basePath}/wholesale`,
    },
    {
      icon: Cpu,
      title: "Lourdes Techlabs Engineering",
      desc: "Custom headless ERP & cloud integrations",
      link: `${basePath}/#solutions`,
    },
  ];

  return (
    <div className="bg-slate-50 border-y border-slate-200/80 py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-md">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-2">
              <Zap className="w-3.5 h-3.5 text-indigo-600" />
              Demo Walkthrough
            </div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Test Key Features of Vendra
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Explore the four core enterprise capabilities built and maintained
              by Lourdes Techlabs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 w-full lg:w-auto">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Link
                  key={idx}
                  href={step.link}
                  className="flex items-start gap-3 p-3.5 rounded-lg bg-white border border-slate-200 shadow-xs hover:border-indigo-400 hover:shadow-md transition-all group"
                >
                  <div className="p-2 rounded-md bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      {step.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
