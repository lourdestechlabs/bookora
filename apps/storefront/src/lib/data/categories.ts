"use server";

import type { CategoryListParams, ProductListParams } from "@spree/sdk";
import { cacheLife, cacheTag } from "next/cache";
import { DEMO_CATEGORIES, getDemoProductsResponse } from "@/lib/demo/demo-data";
import { getAccessToken, getClient, getLocaleOptions } from "@/lib/spree";

async function cachedListCategories(
  params: CategoryListParams | undefined,
  options: { locale?: string; country?: string },
) {
  "use cache: remote";
  cacheLife("hours");
  cacheTag("categories");
  try {
    const res = await getClient().categories.list(params, options);
    if (res?.data && res.data.length > 0) return res;
    return { data: DEMO_CATEGORIES };
  } catch {
    return { data: DEMO_CATEGORIES };
  }
}

export async function getCategories(
  params?: CategoryListParams,
  options?: { locale?: string; country?: string },
) {
  const localeOptions = options ?? (await getLocaleOptions());
  return cachedListCategories(params, localeOptions);
}

export async function cachedGetCategory(
  idOrPermalink: string,
  params: { expand?: string[] } | undefined,
  options: { locale?: string; country?: string },
) {
  "use cache: remote";
  cacheLife("tenMinutes");
  cacheTag("category");
  try {
    return await getClient().categories.get(idOrPermalink, params, options);
  } catch (err) {
    const demo = DEMO_CATEGORIES.find(
      (c) => c.permalink === idOrPermalink || c.id === idOrPermalink,
    );
    if (demo) return demo;
    throw err;
  }
}

export async function getCategory(
  idOrPermalink: string,
  params?: { expand?: string[] },
) {
  const options = await getLocaleOptions();
  return cachedGetCategory(idOrPermalink, params, options);
}

/**
 * Persistent cached category products fetch. Cache key is derived from
 * all function arguments (categoryId, params, locale, country, userToken).
 * Guest users pass undefined so the cache entry is shared.
 */
async function cachedListCategoryProducts(
  categoryId: string,
  params: ProductListParams | undefined,
  options: { locale?: string; country?: string },
  _userToken?: string,
) {
  "use cache: remote";
  cacheLife("tenMinutes");
  cacheTag("products", `category-products:${categoryId}`);
  try {
    const res = await getClient().products.list(
      { ...params, in_category: categoryId },
      options,
    );
    if (res?.data && res.data.length > 0) return res;
    return getDemoProductsResponse({ ...params, in_category: categoryId });
  } catch {
    return getDemoProductsResponse({ ...params, in_category: categoryId });
  }
}

export async function getCategoryProducts(
  categoryId: string,
  params?: ProductListParams,
) {
  const options = await getLocaleOptions();
  const userToken = await getAccessToken();
  return cachedListCategoryProducts(categoryId, params, options, userToken);
}
