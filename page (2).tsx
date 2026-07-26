"use server";

import { getProducts } from "@/services/product.service";
import type { ProductQueryParams } from "@/types";

/** Server action used by the client-side infinite scroll to fetch the next page without a full navigation. */
export async function loadMoreProducts(params: ProductQueryParams) {
  return getProducts(params);
}
