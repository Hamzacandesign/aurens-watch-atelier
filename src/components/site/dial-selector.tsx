import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { getCollection, products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

import { btn } from "./styles";

/**
 * Homepage "choose a dial" interaction: the list of watches drives one large
 * image and its details. Works with pointer, touch and keyboard.
 */
export function DialSelector() {
  const [activeId, setActiveId] = useState(products[0]?.id ?? "");
  const active = products.find((p) => p.id === activeId) ?? products[0];
  if (!active) return null;
  const image = active.images[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <ul
        aria-label="Choose a watch"
        className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 lg:col-span-4 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {products.map((p, i) => {
          const selected = p.id === active.id;
          return (
            <li
              key={p.id}
              className="shrink-0 snap-start lg:border-b lg:border-border lg:first:border-t"
            >
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveId(p.id)}
                onMouseEnter={() => setActiveId(p.id)}
                onFocus={() => setActiveId(p.id)}
                className={cn(
                  "group flex h-11 w-full cursor-pointer items-center gap-4 border px-4 text-left transition-colors duration-300 lg:h-auto lg:border-0 lg:px-0 lg:py-5",
                  selected
                    ? "border-foreground bg-foreground text-background lg:bg-transparent lg:text-foreground"
                    : "border-border text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="eyebrow hidden w-7 text-bronze-deep lg:block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="whitespace-nowrap text-sm lg:display lg:flex-1 lg:text-[1.75rem]">
                  {p.name}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden h-px bg-bronze transition-all duration-500 lg:block",
                    selected ? "w-12" : "w-0",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="lg:col-span-5">
        <Link
          to="/watches/$slug"
          params={{ slug: active.slug }}
          className="block aspect-[4/5] overflow-hidden bg-surface"
          aria-label={`View ${active.name}`}
        >
          <img
            key={active.id}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            className="soft-in h-full w-full object-cover"
          />
        </Link>
      </div>

      <div
        key={active.id}
        className="page-enter flex flex-col lg:col-span-3 lg:pt-5"
        aria-live="polite"
      >
        <p className="eyebrow text-muted-foreground">
          {getCollection(active.collection).name} · {active.reference}
        </p>
        <p className="display mt-4 text-3xl">{active.tagline}</p>
        <dl className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
          <div className="flex justify-between gap-6">
            <dt className="text-muted-foreground">Dial</dt>
            <dd className="text-right">{active.dialColour}</dd>
          </div>
          <div className="flex justify-between gap-6">
            <dt className="text-muted-foreground">Strap</dt>
            <dd className="text-right">{active.strapMaterial}</dd>
          </div>
          <div className="flex justify-between gap-6">
            <dt className="text-muted-foreground">Price</dt>
            <dd className="text-right tabular-nums">{formatPrice(active.price)}</dd>
          </div>
        </dl>
        <Link
          to="/watches/$slug"
          params={{ slug: active.slug }}
          className={`${btn.primary} mt-8 lg:mt-auto`}
        >
          View watch <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}
