import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useState } from "react";

import { ProductCard } from "@/components/site/product-card";
import { QuantityStepper } from "@/components/site/quantity-stepper";
import { btn } from "@/components/site/styles";
import { getCollection, getProductBySlug, getRelatedProducts, type Product } from "@/data/products";
import { useShop } from "@/hooks/use-shop";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/watches/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { name: product.name, tagline: product.tagline };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Watch not found — AUREN" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.name} — AUREN`;
    const description = `${loaderData.tagline} A fictional watch from the AUREN demonstration catalogue.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  return (
    <div className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow text-bronze-deep">Not in the catalogue</p>
      <h1 className="display mt-5 text-5xl md:text-7xl">We couldn't find that watch.</h1>
      <Link to="/watches" className={`${btn.primary} mt-8`}>
        Browse all watches
      </Link>
    </div>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  return (
    <div className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
      <h1 className="display text-5xl">This watch didn't load.</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        {error instanceof Error ? error.message : "Something went wrong."}
      </p>
      <Link to="/watches" className={`${btn.primary} mt-8`}>
        Browse all watches
      </Link>
    </div>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProductBySlug(slug);
  if (!product) return <ProductNotFound />;
  // Keyed so variant, quantity and gallery reset when moving between watches.
  return <ProductView key={product.id} product={product} />;
}

function ProductView({ product }: { product: Product }) {
  const { addToBag, isWishlisted, toggleWishlist } = useShop();
  const [imageIndex, setImageIndex] = useState(0);
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);

  const image = product.images[imageIndex] ?? product.images[0];
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const price = product.price + variant.priceDelta;
  const wished = isWishlisted(product.id);
  const related = getRelatedProducts(product);
  const collection = getCollection(product.collection);

  return (
    <>
      <div className="container-site pt-6 md:pt-8">
        <nav aria-label="Breadcrumb">
          <ol className="eyebrow flex flex-wrap items-center gap-2 text-muted-foreground">
            <li>
              <Link to="/watches" className="link-line">
                Watches
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/watches" search={{ collection: collection.id }} className="link-line">
                {collection.name}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {product.name}
            </li>
          </ol>
        </nav>
      </div>

      <div className="container-site grid gap-10 pb-20 pt-6 md:grid-cols-12 md:gap-8 md:pb-28 md:pt-8">
        {/* Gallery */}
        <section aria-label="Product images" className="md:col-span-7">
          <div className="md:sticky md:top-28 md:grid md:grid-cols-[4.5rem_minmax(0,1fr)] md:gap-4">
            <div className="order-2 aspect-[4/5] overflow-hidden bg-surface">
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                fetchPriority="high"
                className="soft-in h-full w-full object-cover"
              />
            </div>
            <ul className="order-1 mt-3 flex gap-3 md:mt-0 md:flex-col">
              {product.images.map((img, i) => (
                <li key={img.src}>
                  <button
                    type="button"
                    onClick={() => setImageIndex(i)}
                    aria-label={`Show image ${i + 1} of ${product.images.length}`}
                    aria-current={i === imageIndex}
                    className={cn(
                      "block aspect-[4/5] w-16 cursor-pointer overflow-hidden border bg-surface transition-colors md:w-full",
                      i === imageIndex
                        ? "border-foreground"
                        : "border-transparent hover:border-border",
                    )}
                  >
                    <img
                      src={img.src}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Details */}
        <section
          aria-labelledby="product-title"
          className="md:col-span-5 lg:col-span-4 lg:col-start-9"
        >
          <p className="eyebrow text-bronze-deep">
            {collection.name} · Ref. {product.reference}
          </p>
          <h1 id="product-title" className="display mt-4 text-5xl md:text-6xl">
            {product.name}
          </h1>
          <p className="mt-5 text-xl tabular-nums" aria-live="polite">
            {formatPrice(price)}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
            {product.tagline}
          </p>

          <fieldset className="mt-9 border-t border-border pt-7">
            <legend className="eyebrow float-left mb-4 w-full">{product.variantLabel}</legend>
            <div className="clear-both grid gap-2">
              {product.variants.map((v) => {
                const selected = v.id === variant.id;
                return (
                  <label
                    key={v.id}
                    className={cn(
                      "flex min-h-12 cursor-pointer items-center justify-between gap-4 border px-4 py-3 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
                      selected
                        ? "border-foreground"
                        : "border-border hover:border-muted-foreground",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="variant"
                        value={v.id}
                        checked={selected}
                        onChange={() => setVariantId(v.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-2 w-2 rounded-full border border-foreground",
                          selected && "bg-foreground",
                        )}
                      />
                      {v.label}
                    </span>
                    {v.priceDelta > 0 ? (
                      <span className="shrink-0 tabular-nums text-muted-foreground">
                        + {formatPrice(v.priceDelta)}
                      </span>
                    ) : null}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-7 flex items-center gap-5">
            <p className="eyebrow">Quantity</p>
            <QuantityStepper value={quantity} onChange={setQuantity} label={product.name} />
          </div>

          <div className="mt-7 grid gap-3">
            <button
              type="button"
              className={`${btn.primary} h-14 w-full`}
              onClick={() => addToBag(product.id, variant.id, quantity)}
            >
              Add to bag · {formatPrice(price * quantity)}
            </button>
            <button
              type="button"
              aria-pressed={wished}
              className={`${btn.outline} w-full`}
              onClick={() => toggleWishlist(product.id)}
            >
              <Heart className={cn("h-4 w-4", wished && "fill-current")} strokeWidth={1.25} />
              {wished ? "Saved to wishlist" : "Add to wishlist"}
            </button>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Demonstration shop: adding to the bag is real, the checkout is simulated and no payment
            is taken.
          </p>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="eyebrow">Description</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              {product.description}
            </p>
          </div>

          <div className="mt-10 border-t border-border pt-8">
            <h2 className="eyebrow">Specifications</h2>
            <dl className="mt-4 divide-y divide-border text-sm">
              {[
                { label: "Dial", value: product.dialColour },
                { label: "Strap", value: product.strapMaterial },
                { label: "Dimensions", value: product.caseDimensions },
                ...product.specs,
              ].map((s) => (
                <div key={s.label} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 py-3.5">
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-muted-foreground">
              Specifications are illustrative and do not describe a real watch.
            </p>
          </div>
        </section>
      </div>

      <section aria-labelledby="related-heading" className="border-t border-border">
        <div className="container-site py-20 md:py-28">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 id="related-heading" className="display text-4xl md:text-5xl">
              You may also consider
            </h2>
            <Link to="/watches" className="eyebrow link-line shrink-0">
              All watches
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-3">
            {related.map((p, i) => (
              <li key={p.id} className={cn(i === 2 && "hidden lg:block")}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
