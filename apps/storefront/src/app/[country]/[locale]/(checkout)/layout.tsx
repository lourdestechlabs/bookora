"use client";

import { ArrowLeft, ChevronDown, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { VendraLogo } from "@/components/layout/VendraLogo";
import { CheckoutProvider, CheckoutSummary } from "@/contexts/CheckoutContext";
import { POLICY_LINKS } from "@/lib/constants/policies";
import { getStoreName } from "@/lib/store";
import { extractBasePath } from "@/lib/utils/path";

const storeName = getStoreName();

function CheckoutHeader() {
  const pathname = usePathname();
  const basePath = extractBasePath(pathname);
  const t = useTranslations("checkoutLayout");

  return (
    <header className="flex items-center justify-between h-16 border-b border-gray-100 mb-6">
      <Link href={basePath || "/"} className="flex items-center">
        <VendraLogo size="sm" />
      </Link>
      <Link
        href={basePath || "/"}
        className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1 font-medium"
        aria-label={t("backToStore")}
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        {t("backToStore")}
      </Link>
    </header>
  );
}

function CheckoutFooter() {
  const pathname = usePathname();
  const basePath = extractBasePath(pathname);
  const tp = useTranslations("policies");

  return (
    <footer className="mt-auto pt-8 border-t border-gray-200">
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-500">
        {POLICY_LINKS.map((policy) => (
          <li key={policy.slug}>
            <Link
              href={`${basePath}/policies/${policy.slug}`}
              className="hover:underline"
            >
              {tp(policy.nameKey)}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-gray-400">
        &copy; {new Date().getFullYear()} {storeName} by Lourdes Techlabs. All
        rights reserved.
      </p>
    </footer>
  );
}

function MobileOrderSummary() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("checkoutLayout");

  return (
    <div className="lg:hidden border-b border-gray-200 bg-gray-50 -mx-4 px-4 py-3 sm:-mx-6 sm:px-6">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-sm"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2 text-gray-700">
          <ShoppingBag className="w-4 h-4" />
          <span>{isOpen ? t("hideOrderSummary") : t("showOrderSummary")}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {isOpen && (
        <div className="pt-4 pb-2 border-t border-gray-200 mt-3">
          <CheckoutSummary />
        </div>
      )}
    </div>
  );
}

function DesktopOrderSummary() {
  return (
    <div className="sticky top-8">
      <CheckoutSummary />
    </div>
  );
}

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CheckoutProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col">
          <CheckoutHeader />
          <MobileOrderSummary />

          <main className="flex-1 py-8">
            <div className="lg:grid lg:grid-cols-12 lg:gap-12">
              {/* Form area */}
              <div className="lg:col-span-7">{children}</div>

              {/* Order summary - desktop sidebar */}
              <div className="hidden lg:block lg:col-span-5">
                <DesktopOrderSummary />
              </div>
            </div>
          </main>

          <CheckoutFooter />
        </div>
      </div>
    </CheckoutProvider>
  );
}
