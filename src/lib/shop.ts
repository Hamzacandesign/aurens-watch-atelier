import type { Product, ProductVariant } from "@/data/products";

/** Pure cart, wishlist and catalogue logic. No React, no storage. */

export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface ResolvedLine {
  key: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export const MAX_QUANTITY = 5;

export type SortOption = "featured" | "price-asc" | "price-desc";

export function lineKey(productId: string, variantId: string): string {
  return `${productId}::${variantId}`;
}

function clampQuantity(quantity: number): number {
  return Math.max(1, Math.min(MAX_QUANTITY, Math.round(quantity)));
}

/** Adds to an existing line for the same product + variant, or appends one. */
export function addLine(cart: CartLine[], line: CartLine): CartLine[] {
  const key = lineKey(line.productId, line.variantId);
  const existing = cart.find((l) => lineKey(l.productId, l.variantId) === key);
  if (!existing) return [...cart, { ...line, quantity: clampQuantity(line.quantity) }];
  return cart.map((l) =>
    l === existing ? { ...l, quantity: clampQuantity(l.quantity + line.quantity) } : l,
  );
}

/** Sets a line's quantity; zero or less removes the line. */
export function setLineQuantity(cart: CartLine[], key: string, quantity: number): CartLine[] {
  if (quantity <= 0) return removeLine(cart, key);
  return cart.map((l) =>
    lineKey(l.productId, l.variantId) === key ? { ...l, quantity: clampQuantity(quantity) } : l,
  );
}

export function removeLine(cart: CartLine[], key: string): CartLine[] {
  return cart.filter((l) => lineKey(l.productId, l.variantId) !== key);
}

/** Joins cart lines with catalogue data; lines for unknown products are dropped. */
export function resolveLines(cart: CartLine[], catalogue: Product[]): ResolvedLine[] {
  const lines: ResolvedLine[] = [];
  for (const line of cart) {
    const product = catalogue.find((p) => p.id === line.productId);
    if (!product) continue;
    const variant = product.variants.find((v) => v.id === line.variantId) ?? product.variants[0];
    const unitPrice = product.price + variant.priceDelta;
    lines.push({
      key: lineKey(product.id, variant.id),
      product,
      variant,
      quantity: line.quantity,
      unitPrice,
      lineTotal: unitPrice * line.quantity,
    });
  }
  return lines;
}

export function cartSubtotal(lines: ResolvedLine[]): number {
  return lines.reduce((sum, l) => sum + l.lineTotal, 0);
}

export function cartCount(cart: CartLine[]): number {
  return cart.reduce((sum, l) => sum + l.quantity, 0);
}

export function toggleWishlist(wishlist: string[], productId: string): string[] {
  return wishlist.includes(productId)
    ? wishlist.filter((id) => id !== productId)
    : [...wishlist, productId];
}

export interface CatalogueQuery {
  q?: string | undefined;
  collection?: string | undefined;
  sort?: string | undefined;
}

/** Search (name, collection, dial, strap), collection filter and price sort. */
export function queryProducts(catalogue: Product[], query: CatalogueQuery): Product[] {
  const term = (query.q ?? "").trim().toLowerCase();
  let result = catalogue.filter((p) => {
    if (query.collection && p.collection !== query.collection) return false;
    if (!term) return true;
    const haystack = [p.name, p.collection, p.dialColour, p.strapMaterial, p.reference]
      .join(" ")
      .toLowerCase();
    return term.split(/\s+/).every((word) => haystack.includes(word));
  });
  if (query.sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
  if (query.sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
  return result;
}
