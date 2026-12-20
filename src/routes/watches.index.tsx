import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { EmptyState, PageIntro } from "@/components/site/empty-state";
import { ProductCard } from "@/components/site/product-card";
import { btn } from "@/components/site/styles";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { collections, products } from "@/data/products";
import { queryProducts, type SortOption } from "@/lib/shop";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  q: z.string().optional(),
  collection: z.string().optional(),
  sort: z.string().optional(),
});

export const Route = createFileRoute("/watches/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Watches — AUREN" },
      {
        name: "description",
        content:
          "Browse the AUREN catalogue: Meridian, Atlas and Vesper. Search, filter by collection and sort by price. Demonstration catalogue of fictional watches.",
      },
      { property: "og:title", content: "Watches — AUREN" },
      {
        property: "og:description",
        content:
          "The Meridian, Atlas and Vesper collections. A demonstration catalogue of fictional watches.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Catalogue,
});

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

function Catalogue() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [term, setTerm] = useState(search.q ?? "");

  const collection = collections.find((c) => c.id === search.collection)?.id;
  const sort = sortOptions.find((o) => o.value === search.sort)?.value ?? "featured";
  const results = queryProducts(products, { q: term, collection, sort });
  const filtered = Boolean(term.trim()) || Boolean(collection) || sort !== "featured";

  const update = (patch: z.infer<typeof searchSchema>) =>
    void navigate({
      to: ".",
      search: (prev) => ({ ...prev, ...patch }),
      replace: true,
      resetScroll: false,
    });

  const clear = () => {
    setTerm("");
    void navigate({ to: ".", search: {}, replace: true, resetScroll: false });
  };

  const chip = (active: boolean) =>
    cn(
      "eyebrow inline-flex h-11 shrink-0 cursor-pointer items-center border px-5 transition-colors duration-300",
      active
        ? "border-foreground bg-foreground text-background"
        : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
    );

  return (
    <>
      <PageIntro eyebrow="Catalogue" title="Watches">
        <p>
          {collection
            ? collections.find((c) => c.id === collection)?.blurb
            : "Six mechanical watches across three collections. Prices in euro, including an imaginary VAT."}
        </p>
      </PageIntro>

      <div className="container-site pb-24 md:pb-36">
        <div className="flex flex-col gap-4 border-y border-border py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter by collection"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0"
          >
            <button
              type="button"
              aria-pressed={!collection}
              className={chip(!collection)}
              onClick={() => update({ collection: undefined })}
            >
              All
            </button>
            {collections.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={collection === c.id}
                className={chip(collection === c.id)}
                onClick={() => update({ collection: c.id })}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 sm:flex sm:items-center">
            <div className="relative sm:w-64">
              <label htmlFor="catalogue-search" className="sr-only">
                Search watches
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                strokeWidth={1.25}
              />
              <Input
                id="catalogue-search"
                type="search"
                value={term}
                placeholder="Search by name, dial, strap"
                onChange={(e) => {
                  setTerm(e.target.value);
                  update({ q: e.target.value.trim() || undefined });
                }}
                className="h-11 rounded-none border-border bg-transparent pl-10 pr-3 text-base shadow-none focus-visible:border-foreground focus-visible:ring-0 md:text-sm [&::-webkit-search-cancel-button]:hidden"
              />
            </div>
            <Select
              value={sort}
              onValueChange={(value) => update({ sort: value === "featured" ? undefined : value })}
            >
              <SelectTrigger
                aria-label="Sort watches"
                className="h-11 w-[11.5rem] rounded-none border-border bg-transparent shadow-none focus:ring-0"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                {sortOptions.map((o) => (
                  <SelectItem key={o.value} value={o.value} className="rounded-none">
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex h-14 items-center justify-between">
          <p className="text-sm text-muted-foreground" role="status">
            {results.length} {results.length === 1 ? "watch" : "watches"}
          </p>
          {filtered ? (
            <button
              type="button"
              onClick={clear}
              className="eyebrow link-line inline-flex cursor-pointer items-center gap-2"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} /> Clear filters
            </button>
          ) : null}
        </div>

        {results.length === 0 ? (
          <EmptyState
            title="No watches match."
            body="Try a different search term or clear the filters to see the full collection."
            action={
              <button type="button" onClick={clear} className={btn.primary}>
                Show all watches
              </button>
            }
          />
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 md:gap-y-16 lg:grid-cols-3">
            {results.map((p, i) => (
              <li key={p.id}>
                <ProductCard product={p} eager={i < 3} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
