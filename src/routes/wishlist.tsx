import { createFileRoute, Link } from "@tanstack/react-router";

import { EmptyState, PageIntro } from "@/components/site/empty-state";
import { ProductCard } from "@/components/site/product-card";
import { btn } from "@/components/site/styles";
import { products } from "@/data/products";
import { useShop } from "@/hooks/use-shop";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist — AUREN" },
      {
        name: "description",
        content: "The AUREN watches you have saved. Your wishlist is stored in this browser only.",
      },
      { property: "og:title", content: "Wishlist — AUREN" },
      { property: "og:description", content: "The AUREN watches you have saved for later." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Wishlist,
});

function Wishlist() {
  const { wishlist, addToBag, ready } = useShop();
  const saved = products.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <PageIntro eyebrow="Your selection" title="Wishlist">
        <p>Saved in this browser only. Nothing is sent anywhere.</p>
      </PageIntro>
      <div className="container-site pb-24 md:pb-36">
        {!ready ? (
          <p className="border-t border-border py-16 text-sm text-muted-foreground">
            Loading your wishlist…
          </p>
        ) : saved.length === 0 ? (
          <EmptyState
            title="Nothing saved yet."
            body="Use the heart on any watch to keep it here while you decide."
            action={
              <Link to="/watches" className={btn.primary}>
                Explore watches
              </Link>
            }
          />
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 border-t border-border pt-10 md:gap-x-6 lg:grid-cols-3">
            {saved.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
                <button
                  type="button"
                  className={`${btn.outline} mt-4 h-11 w-full px-3`}
                  aria-label={`Add ${p.name} to bag`}
                  onClick={() => addToBag(p.id, p.variants[0].id, 1)}
                >
                  Add to bag
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
