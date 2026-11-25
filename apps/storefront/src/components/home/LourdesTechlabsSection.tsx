import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Mail,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function LourdesTechlabsSection() {
  const capabilities = [
    "Custom Headless Commerce Development & Migration",
    "B2B Wholesale Portal & Multi-Vendor Customization",
    "Enterprise ERP, CRM & WMS Middleware Integration",
    "High-Concurrency Performance Tuning & Edge Caching",
    "Custom Checkout Flow & Global Payment Orchestration",
    "24/7 Dedicated Cloud Infrastructure Support & SLAs",
  ];

  return (
    <section
      id="solutions"
      className="py-20 bg-gradient-to-b from-slate-900 to-slate-950 text-white relative overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-indigo-600/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Lourdes Techlabs Services Pitch */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 border border-indigo-400/20 text-indigo-400 uppercase tracking-wider mb-4">
              <Briefcase className="w-3.5 h-3.5" />
              Lourdes Techlabs Engineering
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Transform Your Commerce with Custom Engineering by{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300">
                Lourdes Techlabs
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Vendra is built to be customized. Whether you need an omnichannel
              B2B wholesale platform, bespoke third-party enterprise
              integrations, or multi-storefront international deployments,
              Lourdes Techlabs delivers end-to-end engineering excellence.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {capabilities.map((cap, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-200 font-medium">
                    {cap}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                size="lg"
                asChild
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-600/30"
              >
                <a href="#contact-lourdes">
                  Schedule Strategy Session{" "}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="border-slate-700 bg-slate-800/60 text-slate-200 hover:bg-slate-800 hover:text-white"
              >
                <a
                  href="mailto:info@lourdestechlabs.com?subject=Vendra%20Commerce%20Inquiry"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  info@lourdestechlabs.com
                </a>
              </Button>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Card */}
          <div id="contact-lourdes" className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-800/60 backdrop-blur-md p-8 shadow-2xl relative">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                Enterprise Solutions
              </div>
              <h3 className="text-xl font-bold text-white">
                Request a Custom Vendra Build
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Connect directly with our engineering team to evaluate your
                architecture, migration timeline, and bespoke custom
                requirements.
              </p>

              <div className="mt-6 space-y-4">
                <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-700/60">
                  <div className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
                    Official Engineering Studio
                  </div>
                  <div className="text-base font-bold text-white mt-1">
                    Lourdes Techlabs
                  </div>
                  <div className="text-xs text-indigo-400 mt-0.5">
                    Enterprise Commerce &amp; Cloud Engineering
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-700/60">
                  <div className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
                    Direct Partner Contact
                  </div>
                  <a
                    href="mailto:info@lourdestechlabs.com"
                    className="text-sm font-semibold text-indigo-300 hover:text-indigo-200 transition-colors mt-1 block"
                  >
                    info@lourdestechlabs.com
                  </a>
                  <div className="text-xs text-slate-400 mt-1">
                    Typical response within 24 hours.
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-700/60 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
                      Demo Platform Status
                    </div>
                    <div className="text-sm font-semibold text-emerald-400 mt-0.5 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Vendra v1.0 Demo Active
                    </div>
                  </div>
                  <ShieldCheck className="w-7 h-7 text-indigo-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
