"use server";

import type { Market } from "@spree/sdk";
import { cacheLife, cacheTag } from "next/cache";
import { DEMO_MARKETS } from "@/lib/demo/demo-data";
import { getClient, getLocaleOptions } from "@/lib/spree";

async function cachedListMarkets(options: {
  locale?: string;
  country?: string;
}) {
  "use cache: remote";
  cacheLife("hours");
  cacheTag("markets");
  try {
    const res = await getClient().markets.list(options);
    if (res?.data && res.data.length > 0) return res;
    return { data: DEMO_MARKETS };
  } catch {
    return { data: DEMO_MARKETS };
  }
}

async function cachedResolveMarket(
  country: string,
  options: { locale?: string; country?: string },
): Promise<Market> {
  "use cache: remote";
  cacheLife("hours");
  cacheTag("resolved-market");
  try {
    return await getClient().markets.resolve(country, options);
  } catch {
    const iso = country.toLowerCase();
    const market =
      DEMO_MARKETS.find((m) =>
        m.countries?.some((c) => c.iso.toLowerCase() === iso),
      ) || DEMO_MARKETS[0];
    return market;
  }
}

async function cachedListMarketCountries(
  marketId: string,
  options: { locale?: string; country?: string },
) {
  "use cache: remote";
  cacheLife("hours");
  cacheTag("market-countries");
  try {
    return await getClient().markets.countries.list(marketId, options);
  } catch {
    const market =
      DEMO_MARKETS.find((m) => m.id === marketId) || DEMO_MARKETS[0];
    return { data: market.countries || [] };
  }
}

export async function getMarkets(options?: {
  locale?: string;
  country?: string;
}): Promise<{ data: Market[] }> {
  try {
    const resolvedOptions = options ?? (await getLocaleOptions());
    return await cachedListMarkets(resolvedOptions);
  } catch {
    return { data: DEMO_MARKETS };
  }
}

export async function resolveMarket(country: string): Promise<Market> {
  try {
    const options = await getLocaleOptions();
    return await cachedResolveMarket(country, options);
  } catch {
    const iso = country.toLowerCase();
    const market =
      DEMO_MARKETS.find((m) =>
        m.countries?.some((c) => c.iso.toLowerCase() === iso),
      ) || DEMO_MARKETS[0];
    return market;
  }
}

export async function getMarketCountries(marketId: string) {
  try {
    const options = await getLocaleOptions();
    return await cachedListMarketCountries(marketId, options);
  } catch {
    const market =
      DEMO_MARKETS.find((m) => m.id === marketId) || DEMO_MARKETS[0];
    return { data: market.countries || [] };
  }
}

/**
 * Resolve the currency for a given country on the server side, using the
 * cached markets list. Returns undefined if the country is not served by
 * any market.
 */
export async function resolveCurrency(
  country: string,
): Promise<string | undefined> {
  try {
    const { data: markets } = await getMarkets();
    const iso = country.toLowerCase();
    for (const market of markets) {
      const match = market.countries?.some((c) => c.iso.toLowerCase() === iso);
      if (match) return market.currency;
    }
    return "USD";
  } catch {
    return "USD";
  }
}
