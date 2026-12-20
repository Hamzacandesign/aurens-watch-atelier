import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { DemoNotice } from "@/components/site/empty-state";
import { btn } from "@/components/site/styles";
import { formatPrice } from "@/lib/format";
import { loadDemoOrder, type DemoOrder } from "@/lib/orders";

export const Route = createFileRoute("/order-confirmation")({
  head: () => ({
    meta: [
      { title: "Demo order confirmed — AUREN" },
      {
        name: "description",
        content:
          "Confirmation of a simulated AUREN order. No payment was taken and nothing will be shipped.",
      },
      { property: "og:title", content: "Demo order confirmed — AUREN" },
      {
        property: "og:description",
        content: "Confirmation of a simulated order. No payment was taken.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrderConfirmation,
});

function OrderConfirmation() {
  // undefined = not read yet, null = no order in this browser.
  const [order, setOrder] = useState<DemoOrder | null | undefined>(undefined);
  useEffect(() => setOrder(loadDemoOrder()), []);

  if (order === undefined) return <div className="min-h-[60vh]" aria-busy="true" />;

  if (order === null) {
    return (
      <div className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="eyebrow text-bronze-deep">No demo order found</p>
        <h1 className="display mt-5 text-5xl md:text-7xl">Nothing has been ordered yet.</h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
          Add a watch to your bag and complete the demonstration checkout to see a confirmation
          here.
        </p>
        <Link to="/watches" className={`${btn.primary} mt-8`}>
          Explore watches
        </Link>
      </div>
    );
  }

  const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(
    new Date(order.placedAt),
  );

  return (
    <div className="container-site py-14 md:py-24">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow text-bronze-deep">Demo order confirmed</p>
          <h1 className="display mt-5 text-5xl md:text-7xl">
            Thank you. Nothing has been charged.
          </h1>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-border py-6 text-sm">
            <div>
              <dt className="eyebrow text-muted-foreground">Order number</dt>
              <dd className="mt-2 tabular-nums">{order.number}</dd>
            </div>
            <div>
              <dt className="eyebrow text-muted-foreground">Date</dt>
              <dd className="mt-2">{date}</dd>
            </div>
          </dl>
          <div className="mt-8">
            <DemoNotice>
              This was a simulated order. No payment was taken, no confirmation email is sent and no
              watch will be shipped.
            </DemoNotice>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/watches" className={btn.primary}>
              Continue browsing
            </Link>
            <Link to="/" className={btn.outline}>
              Return home
            </Link>
          </div>
        </div>

        <section aria-labelledby="confirmed-items" className="lg:col-span-5 lg:col-start-8">
          <div className="bg-secondary p-7">
            <h2 id="confirmed-items" className="eyebrow">
              Items in this demo order
            </h2>
            <ul className="mt-5 divide-y divide-border">
              {order.items.map((item) => (
                <li
                  key={`${item.name}-${item.variant}`}
                  className="grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-4 py-4"
                >
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/5] w-full bg-surface object-cover"
                  />
                  <div className="min-w-0">
                    <p className="display text-xl">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.variant} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm tabular-nums">{formatPrice(item.lineTotal)}</p>
                </li>
              ))}
            </ul>
            <div className="flex items-baseline justify-between border-t border-border pt-5">
              <p className="eyebrow">Total (not charged)</p>
              <p className="display text-3xl tabular-nums">{formatPrice(order.total)}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
