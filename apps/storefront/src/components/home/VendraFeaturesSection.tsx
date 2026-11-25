import { Code2, Gauge, Server, Sparkles, Workflow } from "lucide-react";

export function VendraFeaturesSection() {
  const features = [
    {
      icon: Gauge,
      badge: "Performance",
      title: "Sub-Second Headless Speed",
      description:
        "Built on Next.js 16 and React 19 Server Components. Delivers sub-100ms TTFB, instant client hydration, and zero layout shift across mobile and desktop devices.",
    },
    {
      icon: Workflow,
      badge: "Unified Commerce",
      title: "Omnichannel DTC & B2B In One Core",
      description:
        "Manage public consumer storefronts alongside gated B2B wholesale portals with custom price lists, volume discounts, net-payment terms, and SKU bulk ordering.",
    },
    {
      icon: Server,
      badge: "Cloud Architecture",
      title: "Enterprise Reliability & Autoscaling",
      description:
        "Engineered for high-concurrency flash sales and mission-critical uptime. Containerized Docker/Kubernetes architecture with CDN edge-caching and distributed Redis.",
    },
    {
      icon: Code2,
      badge: "Custom Engineering",
      title: "Bespoke Lourdes Techlabs Integration",
      description:
        "Seamlessly bridge your existing SAP, Salesforce, NetSuite ERP, Stripe, and custom warehouse management systems with white-glove engineering by Lourdes Techlabs.",
    },
  ];

  return (
    <section
      id="demo-features"
      className="py-20 bg-white border-b border-slate-200"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            The Vendra Advantage
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Engineered for Modern Enterprise Brands
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Vendra unites the agility of headless modern frontend frameworks
            with the rock-solid stability of an enterprise-grade API, fully
            tailored by Lourdes Techlabs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="relative flex flex-col p-6 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-indigo-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100/70 px-2.5 py-0.5 rounded-full">
                    {feature.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
