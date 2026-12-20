import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import type { FormEvent } from "react";
import { z } from "zod";

import { DemoNotice, EmptyState, PageIntro } from "@/components/site/empty-state";
import { btn, fieldInput } from "@/components/site/styles";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useShop } from "@/hooks/use-shop";
import { formatPrice } from "@/lib/format";
import { saveDemoOrder } from "@/lib/orders";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Demonstration checkout — AUREN" },
      {
        name: "description",
        content:
          "A simulated checkout for the AUREN demonstration shop. No payment is taken and no personal details are stored.",
      },
      { property: "og:title", content: "Demonstration checkout — AUREN" },
      {
        property: "og:description",
        content: "A simulated checkout. No payment is taken and nothing is shipped.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

/** Fictional details so nobody needs to type real ones. */
const sample = {
  name: "Alex Sample",
  email: "alex.sample@example.com",
  address: "1 Example Street",
  city: "Demoville",
  postcode: "00000",
  country: "Exampleland",
};

const detailsSchema = z.object({
  name: z.string().trim().min(1, "Enter a name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  address: z.string().trim().min(1, "Enter an address").max(200),
  city: z.string().trim().min(1, "Enter a city").max(100),
  postcode: z.string().trim().min(1, "Enter a postcode").max(20),
  country: z.string().trim().min(1, "Enter a country").max(100),
});

type Details = z.infer<typeof detailsSchema>;
type FieldName = keyof Details;

const fields: { name: FieldName; label: string; type: string; wide?: boolean }[] = [
  { name: "name", label: "Full name", type: "text", wide: true },
  { name: "email", label: "Email", type: "email", wide: true },
  { name: "address", label: "Address", type: "text", wide: true },
  { name: "city", label: "City", type: "text" },
  { name: "postcode", label: "Postcode", type: "text" },
  { name: "country", label: "Country", type: "text", wide: true },
];

function Checkout() {
  const { lines, subtotal, clearBag, ready } = useShop();
  const navigate = useNavigate();
  const [values, setValues] = useState<Details>(sample);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [placing, setPlacing] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = detailsSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<FieldName, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !(key in next)) next[key as FieldName] = issue.message;
      }
      setErrors(next);
      return;
    }
    setPlacing(true);
    // Only the bag contents are kept for the confirmation page; the form details are discarded.
    saveDemoOrder({
      number: `AUR-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
      placedAt: new Date().toISOString(),
      total: subtotal,
      items: lines.map((l) => ({
        name: l.product.name,
        variant: l.variant.label,
        quantity: l.quantity,
        lineTotal: l.lineTotal,
        image: l.product.images[0].src,
      })),
    });
    clearBag();
    void navigate({ to: "/order-confirmation" });
  };

  if (placing) return <div className="min-h-[60vh]" aria-busy="true" />;

  return (
    <>
      <PageIntro eyebrow="Simulation" title="Demo checkout" />
      <div className="container-site pb-24 md:pb-36">
        {!ready ? (
          <p className="border-t border-border py-16 text-sm text-muted-foreground">
            Loading your bag…
          </p>
        ) : lines.length === 0 ? (
          <EmptyState
            title="There is nothing to check out."
            body="Add a watch to your bag first, then return here to try the simulated checkout."
            action={
              <Link to="/watches" className={btn.primary}>
                Explore watches
              </Link>
            }
          />
        ) : (
          <div className="grid gap-12 lg:grid-cols-12">
            <form onSubmit={onSubmit} noValidate className="lg:col-span-7">
              <DemoNotice>
                This checkout is a simulation. No payment is taken, nothing is shipped and the
                details below are never sent or stored. Please keep the sample details rather than
                entering your own.
              </DemoNotice>

              <fieldset className="mt-10">
                <legend className="display text-3xl">Delivery details</legend>
                <p className="mt-2 text-sm text-muted-foreground">
                  Pre-filled with fictional sample details.
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {fields.map((f) => {
                    const error = errors[f.name];
                    return (
                      <div key={f.name} className={f.wide ? "sm:col-span-2" : undefined}>
                        <Label
                          htmlFor={`checkout-${f.name}`}
                          className="eyebrow text-muted-foreground"
                        >
                          {f.label}
                        </Label>
                        <Input
                          id={`checkout-${f.name}`}
                          name={f.name}
                          type={f.type}
                          autoComplete="off"
                          value={values[f.name]}
                          aria-invalid={error ? true : undefined}
                          aria-describedby={error ? `checkout-${f.name}-error` : undefined}
                          onChange={(e) => {
                            setValues((v) => ({ ...v, [f.name]: e.target.value }));
                            setErrors((prev) => {
                              const next = { ...prev };
                              delete next[f.name];
                              return next;
                            });
                          }}
                          className={`${fieldInput} mt-2`}
                        />
                        {error ? (
                          <p
                            id={`checkout-${f.name}-error`}
                            className="mt-2 text-xs text-destructive"
                          >
                            {error}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </fieldset>

              <section aria-labelledby="payment-heading" className="mt-12">
                <h2 id="payment-heading" className="display text-3xl">
                  Payment
                </h2>
                <div className="mt-6 flex items-center justify-between gap-4 border border-border px-5 py-5">
                  <div>
                    <p className="text-sm">Demonstration card</p>
                    <p className="mt-1 text-sm tabular-nums text-muted-foreground">
                      •••• •••• •••• 0000 · no expiry
                    </p>
                  </div>
                  <span className="eyebrow text-bronze-deep">Simulated</span>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  There are no card fields here on purpose: this site cannot accept payment.
                </p>
              </section>

              <button type="submit" className={`${btn.primary} mt-10 h-14 w-full sm:w-auto`}>
                Place demo order · {formatPrice(subtotal)}
              </button>
            </form>

            <aside aria-labelledby="order-summary-heading" className="lg:col-span-4 lg:col-start-9">
              <div className="bg-secondary p-7 lg:sticky lg:top-32">
                <h2 id="order-summary-heading" className="eyebrow">
                  Order summary
                </h2>
                <ul className="mt-5 divide-y divide-border">
                  {lines.map((l) => (
                    <li
                      key={l.key}
                      className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-4 py-4"
                    >
                      <img
                        src={l.product.images[0].src}
                        alt=""
                        loading="lazy"
                        className="aspect-[4/5] w-full bg-surface object-cover"
                      />
                      <div className="min-w-0">
                        <p className="display text-lg">{l.product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {l.variant.label} · Qty {l.quantity}
                        </p>
                      </div>
                      <p className="text-sm tabular-nums">{formatPrice(l.lineTotal)}</p>
                    </li>
                  ))}
                </ul>
                <div className="flex items-baseline justify-between border-t border-border pt-5">
                  <p className="eyebrow">Total</p>
                  <p className="display text-3xl tabular-nums">{formatPrice(subtotal)}</p>
                </div>
                <Link to="/bag" className="eyebrow link-line mt-6 inline-block">
                  Edit bag
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
