import { describe, expect, it } from "vitest";

import { products } from "@/data/products";
import {
  addLine,
  cartCount,
  cartSubtotal,
  queryProducts,
  removeLine,
  resolveLines,
  setLineQuantity,
  toggleWishlist,
  lineKey,
  MAX_QUANTITY,
} from "@/lib/shop";

const ivory = "p-meridian-ivory";
const slate = "p-vesper-slate";

describe("cart", () => {
  it("merges the same product and variant into one line", () => {
    let cart = addLine([], { productId: ivory, variantId: "regular", quantity: 1 });
    cart = addLine(cart, { productId: ivory, variantId: "regular", quantity: 2 });
    expect(cart).toEqual([{ productId: ivory, variantId: "regular", quantity: 3 }]);
  });

  it("keeps different variants of one product as separate lines", () => {
    let cart = addLine([], { productId: ivory, variantId: "regular", quantity: 1 });
    cart = addLine(cart, { productId: ivory, variantId: "short", quantity: 1 });
    expect(cart).toHaveLength(2);
    expect(cartCount(cart)).toBe(2);
  });

  it("caps a line at the maximum quantity", () => {
    const cart = addLine([], { productId: ivory, variantId: "regular", quantity: 99 });
    expect(cart[0]?.quantity).toBe(MAX_QUANTITY);
  });

  it("removes a line when its quantity is set to zero", () => {
    const cart = addLine([], { productId: ivory, variantId: "regular", quantity: 2 });
    expect(setLineQuantity(cart, lineKey(ivory, "regular"), 0)).toEqual([]);
    expect(removeLine(cart, lineKey(ivory, "regular"))).toEqual([]);
  });

  it("calculates the subtotal from base price, variant surcharge and quantity", () => {
    // Meridian 38 Ivory €1,480 x 2, Vesper 36 Slate €1,290 + €160 display caseback x 1
    const cart = [
      { productId: ivory, variantId: "regular", quantity: 2 },
      { productId: slate, variantId: "display", quantity: 1 },
    ];
    expect(cartSubtotal(resolveLines(cart, products))).toBe(1480 * 2 + 1290 + 160);
  });

  it("ignores lines whose product no longer exists", () => {
    expect(resolveLines([{ productId: "gone", variantId: "x", quantity: 1 }], products)).toEqual(
      [],
    );
  });
});

describe("wishlist", () => {
  it("adds then removes a product", () => {
    const added = toggleWishlist([], ivory);
    expect(added).toEqual([ivory]);
    expect(toggleWishlist(added, ivory)).toEqual([]);
  });
});

describe("catalogue query", () => {
  it("filters by collection", () => {
    const result = queryProducts(products, { collection: "atlas" });
    expect(result.map((p) => p.collection)).toEqual(["atlas", "atlas"]);
  });

  it("searches by name and dial colour", () => {
    expect(queryProducts(products, { q: "navy" }).map((p) => p.slug)).toEqual([
      "atlas-diver-40-navy",
    ]);
    expect(queryProducts(products, { q: "zzz" })).toEqual([]);
  });

  it("sorts by price in both directions", () => {
    const asc = queryProducts(products, { sort: "price-asc" }).map((p) => p.price);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    const desc = queryProducts(products, { sort: "price-desc" }).map((p) => p.price);
    expect(desc).toEqual([...desc].sort((a, b) => b - a));
  });
});
