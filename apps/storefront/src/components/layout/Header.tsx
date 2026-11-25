import type { Category } from "@spree/sdk";
import { User } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { CartButton } from "@/components/layout/CartButton";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { SearchToggle } from "@/components/layout/SearchToggle";
import { VendraLogo } from "@/components/layout/VendraLogo";
import { Button } from "@/components/ui/button";
import { isWholesaleEnabled } from "@/lib/spree";
import { getStoreName } from "@/lib/store";

const LazyMobileMenu = dynamic(
  () =>
    import("@/components/layout/MobileMenu").then((mod) => ({
      default: mod.MobileMenu,
    })),
  {
    loading: () => (
      <div className="inline-flex items-center justify-center h-10 w-10" />
    ),
  },
);

const LazyRegionPreferences = dynamic(
  () =>
    import("@/components/layout/RegionPreferences").then((mod) => ({
      default: mod.RegionPreferences,
    })),
  {
    loading: () => <div className="size-11" aria-hidden="true" />,
  },
);

const storeName = getStoreName();

interface HeaderProps {
  basePath: string;
  locale: Locale;
  mobileNavigation: ReactNode;
}

interface HeaderMobileMenuProps {
  rootCategories: Category[];
  basePath: string;
}

export function HeaderMobileMenu({
  rootCategories,
  basePath,
}: HeaderMobileMenuProps) {
  return (
    <LazyMobileMenu
      rootCategories={rootCategories}
      basePath={basePath}
      wholesaleEnabled={isWholesaleEnabled()}
    />
  );
}

export async function Header({
  basePath,
  locale,
  mobileNavigation,
}: HeaderProps) {
  const t = await getTranslations({ locale, namespace: "header" });
  const wholesaleEnabled = isWholesaleEnabled();

  return (
    <div className="w-full">
      {/* Top Demo Showcase Banner */}
      <DemoBanner basePath={basePath} />

      {/* Main Navbar */}
      <SearchToggle
        basePath={basePath}
        left={mobileNavigation}
        center={
          <Link
            href={basePath || "/"}
            className="group flex min-w-0 items-center rounded-xl px-2 py-1.5 transition-opacity hover:opacity-90 sm:px-4"
            aria-label={`${storeName} Home`}
          >
            <VendraLogo
              variant="white"
              size="xl"
              subtitleLayout="inline"
            />
          </Link>
        }
        rightStart={
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <Link
              href={`${basePath}/products`}
              className="px-2 py-1.5 text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              All Products
            </Link>
            {/* Trade portal entry point */}
            {wholesaleEnabled && (
              <Link
                href={`${basePath}/wholesale`}
                className="whitespace-nowrap px-2 py-1.5 text-sm font-medium text-white/90 transition-colors hover:text-white"
              >
                {t("wholesale")}
              </Link>
            )}
            <Link
              href={`${basePath}/#solutions`}
              className="whitespace-nowrap px-2 py-1.5 text-sm font-semibold text-white/90 transition-colors hover:text-white"
            >
              Lourdes Techlabs
            </Link>
            <LazyRegionPreferences variant="header" />
          </div>
        }
        rightEnd={
          <>
            {/* Account - desktop only */}
            <div className="hidden md:block">
              <Button variant="ghost" size="icon-lg" asChild>
                <Link
                  href={`${basePath}/account`}
                  aria-label={t("account")}
                  className="text-white hover:bg-white/15 hover:text-white"
                >
                  <User className="size-5" />
                </Link>
              </Button>
            </div>

            {/* Cart */}
            <CartButton />
          </>
        }
      />
    </div>
  );
}
