import type { Category } from "@spree/sdk";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { VendraLogo } from "@/components/layout/VendraLogo";
import { POLICY_LINKS } from "@/lib/constants/policies";
import { isWholesaleEnabled } from "@/lib/spree";
import { getStoreName } from "@/lib/store";
import { CurrentYear } from "./CurrentYear";

const storeName = getStoreName();

interface FooterProps {
  basePath: string;
  locale: Locale;
  categoryLinks: ReactNode;
}

interface FooterCategoryLinksProps {
  rootCategories: Category[];
  basePath: string;
}

export function FooterCategoryLinks({
  rootCategories,
  basePath,
}: FooterCategoryLinksProps) {
  return rootCategories.map((category) => (
    <li key={category.id}>
      <Link
        href={`${basePath}/c/${category.permalink}`}
        className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
      >
        {category.name}
      </Link>
    </li>
  ));
}

export async function Footer({ basePath, locale, categoryLinks }: FooterProps) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const tp = await getTranslations({ locale, namespace: "policies" });
  const wholesaleEnabled = isWholesaleEnabled();

  return (
    <footer className="bg-slate-950 text-gray-300 border-t border-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
          {/* Brand & Lourdes Techlabs Mission */}
          <div className="col-span-1 md:col-span-2">
            <Link href={basePath || "/"} className="inline-block">
              <VendraLogo variant="white" size="lg" />
            </Link>
            <p className="mt-4 text-sm text-neutral-400 leading-relaxed max-w-md">
              Vendra is an enterprise-grade digital commerce platform engineered
              and customized by <strong>Lourdes Techlabs</strong>. We empower
              ambitious brands with high-performance headless architecture,
              omnichannel DTC and B2B capabilities, and custom integrations.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href={`${basePath}/#solutions`}
                className="text-sm text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
              >
                Explore Lourdes Techlabs Solutions &rarr;
              </Link>
              <Link
                href={`${basePath}/#contact-lourdes`}
                className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
              >
                Schedule Architecture Consultation
              </Link>
              <a
                href="mailto:info@lourdestechlabs.com"
                className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
              >
                info@lourdestechlabs.com
              </a>
            </div>
          </div>

          {/* Catalog & Shop */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t("shop")}
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href={`${basePath}/products`}
                  className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
                >
                  {t("allProducts")}
                </Link>
              </li>
              {categoryLinks}
            </ul>
          </div>

          {/* Account & Wholesale */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t("account")}
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href={`${basePath}/account`}
                  className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
                >
                  {t("myAccount")}
                </Link>
              </li>
              <li>
                <Link
                  href={`${basePath}/account/orders`}
                  className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
                >
                  {t("orderHistory")}
                </Link>
              </li>
              <li>
                <Link
                  href={`${basePath}/cart`}
                  className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
                >
                  {t("cart")}
                </Link>
              </li>
              {wholesaleEnabled && (
                <li>
                  <Link
                    href={`${basePath}/wholesale`}
                    className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
                  >
                    {t("wholesale")}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Policies & Compliance */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t("policies")}
            </h3>
            <ul className="mt-4 space-y-3">
              {POLICY_LINKS.map((policy) => (
                <li key={policy.slug}>
                  <Link
                    href={`${basePath}/policies/${policy.slug}`}
                    className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
                  >
                    {tp(policy.nameKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright & Engineering Credits */}
        <div className="mt-12 pt-8 border-t border-neutral-900 text-xs text-neutral-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            &copy; <CurrentYear /> {storeName}{" "}
            <a
              href="mailto:info@lourdestechlabs.com"
              className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
            >
              Lourdes Techlabs
            </a>
            . All rights reserved.
          </p>
          <p className="text-neutral-500">
            Engineered with Next.js 16, React 19 &amp; Enterprise Headless
            Commerce Architecture.
          </p>
        </div>
      </div>
    </footer>
  );
}
