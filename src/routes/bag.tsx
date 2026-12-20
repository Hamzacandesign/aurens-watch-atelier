import { createFileRoute, Link } from "@tanstack/react-router";
import { X } from "lucide-react";

import { EmptyState, PageIntro } from "@/components/site/empty-state";
import { QuantityStepper } from "@/components/site/quantity-stepper";
import { btn } from "@/components/site/styles";
import { useShop } from "@/hooks/use-shop";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/bag")({
  head: () => ({
    meta: [
      { title: "Your bag — AUREN" },
      {
        name: "description",
        content:
          "Review the watches in your AUREN demonstration bag, update quantities and continue to the simulated checkout.",
      },
      { property: "og:title", content: "Your bag — AUREN" },
      {
        property: "og:description",
        content: "Review the watches in your AUREN demonstration bag.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Bag,
});

function Bag() {
  const { lines, subtotal, count, setQuantity, removeFromBag, ready } = useShop();

  return (
    <>
      <PageIntro eyebrow="Your selection" title="Bag" />
      <div className="container-site pb-24 md:pb-36">
        {!ready ? (
          <p className="border-t border-border py-16 text-sm text-muted-foreground">
            Loading your bag…
          </p>
        ) : lines.length === 0 ? (
          <EmptyState
            title="Your bag is empty."
            body="When you add a watch it will appear here, and it will still be here when you come back in this browser."
            action={
              <Link to="/watches" className={btn.primary}>
                Explore watches
              </Link>
            }
          />
        ) : (
          <div className="grid gap-12 lg:grid-cols-12">
            <ul className="divide-y divide-border border-y border-border lg:col-span-8">
              {lines.map((line) => (
                <li
                  key={line.key}
                  className="grid grid-cols-[6rem_minmax(0,1fr)] gap-5 py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8"
                >
                  <Link
                    to="/watches/$slug"
                    params={{ slug: line.product.slug }}
                    className="block aspect-[4/5] bg-surface"
                  >
                    <img
                      src={line.product.images[0].src}
                      alt={line.product.images[0].alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h2 className="display text-2xl sm:text-3xl">
                          <Link to="/watches/$slug" params={{ slug: line.product.slug }}>
                            {line.product.name}
                          </Link>
                        </h2>
                        <p className="mt-1.5 text-sm text-muted-foreground">{line.variant.label}</p>
                        <p className="mt-1 text-sm tabular-nums text-muted-foreground">
                          {formatPrice(line.unitPrice)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromBag(line.key)}
                        aria-label={`Remove ${line.product.name} from bag`}
                        className="-mr-3 -mt-2 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <X className="h-4 w-4" strokeWidth={1.25} />
                      </button>
                    </div>
                    <div className="mt-auto flex items-end justify-between pt-5">
                      <QuantityStepper
                        size="sm"
                        value={line.quantity}
                        label={line.product.name}
                        onChange={(q) => setQuantity(line.key, q)}
                      />
                      <p className="text-base tabular-nums">{formatPrice(line.lineTotal)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside aria-labelledby="summary-heading" className="lg:col-span-4">
              <div className="bg-secondary p-7 lg:sticky lg:top-32">
                <h2 id="summary-heading" className="eyebrow">
                  Summary
                </h2>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Items</dt>
                    <dd className="tabular-nums">{count}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Delivery</dt>
                    <dd>Not applicable (demo)</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-border pt-4">
                    <dt className="eyebrow">Subtotal</dt>
                    <dd className="display text-3xl tabular-nums">{formatPrice(subtotal)}</dd>
                  </div>
                </dl>
                <Link to="/checkout" className={`${btn.primary} mt-7 w-full`}>
                  Continue to demo checkout
                </Link>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  The checkout is a simulation. No payment is taken and nothing is shipped.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
