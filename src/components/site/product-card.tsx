import { Link } from "@tanstack/react-router";

import { getCollection, type Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

import { WishlistButton } from "./wishlist-button";

export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const [primary, secondary] = product.images;
  return (
    <article className="group relative">
      <Link to="/watches/$slug" params={{ slug: product.slug }} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          <img
            src={primary.src}
            alt={primary.alt}
            width={primary.width}
            height={primary.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out group-hover:opacity-0 group-focus-visible:opacity-0"
          />
          {secondary ? (
            <img
              src={secondary.src}
              alt=""
              aria-hidden="true"
              width={secondary.width}
              height={secondary.height}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition duration-700 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
          ) : null}
        </div>
        <div className="pt-4">
          <p className="eyebrow text-muted-foreground">{getCollection(product.collection).name}</p>
          <h3 className="display mt-2 text-xl md:text-2xl">{product.name}</h3>
          <p className="mt-1.5 text-sm tabular-nums">{formatPrice(product.price)}</p>
        </div>
      </Link>
      <WishlistButton
        productId={product.id}
        productName={product.name}
        className="absolute right-1 top-1"
      />
    </article>
  );
}
