import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useShop } from "@/hooks/use-shop";
import { formatPrice } from "@/lib/format";

import { QuantityStepper } from "./quantity-stepper";
import { btn } from "./styles";

export function BagDrawer() {
  const { bagOpen, setBagOpen, lines, subtotal, count, setQuantity, removeFromBag } = useShop();
  const close = () => setBagOpen(false);

  return (
    <Sheet open={bagOpen} onOpenChange={setBagOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 border-l-0 p-0 sm:max-w-md">
        <div className="flex h-16 shrink-0 items-center border-b border-border px-6">
          <SheetTitle className="eyebrow font-medium">
            Your bag <span className="text-muted-foreground">({count})</span>
          </SheetTitle>
          <SheetDescription className="sr-only">
            Watches currently in your demonstration bag
          </SheetDescription>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center px-6">
            <p className="display text-4xl">Your bag is empty.</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Add a watch to see it here. Your bag is saved in this browser.
            </p>
            <Link to="/watches" onClick={close} className={`${btn.primary} mt-8`}>
              Explore watches
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map((line) => (
                <li key={line.key} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 py-5">
                  <Link
                    to="/watches/$slug"
                    params={{ slug: line.product.slug }}
                    onClick={close}
                    className="block aspect-[4/5] bg-surface"
                  >
                    <img
                      src={line.product.images[0].src}
                      alt={line.product.images[0].alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="display text-xl">{line.product.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{line.variant.label}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromBag(line.key)}
                        aria-label={`Remove ${line.product.name} from bag`}
                        className="-mr-2 -mt-2 inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <X className="h-4 w-4" strokeWidth={1.25} />
                      </button>
                    </div>
                    <div className="mt-auto flex items-end justify-between pt-4">
                      <QuantityStepper
                        size="sm"
                        value={line.quantity}
                        label={line.product.name}
                        onChange={(q) => setQuantity(line.key, q)}
                      />
                      <p className="text-sm tabular-nums">{formatPrice(line.lineTotal)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="shrink-0 border-t border-border px-6 pb-6 pt-5">
              <div className="flex items-baseline justify-between">
                <p className="eyebrow">Subtotal</p>
                <p className="display text-2xl tabular-nums">{formatPrice(subtotal)}</p>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Demonstration only. No payment is taken and nothing is shipped.
              </p>
              <div className="mt-5 grid gap-3">
                <Link to="/checkout" onClick={close} className={btn.primary}>
                  Demo checkout
                </Link>
                <Link to="/bag" onClick={close} className={btn.outline}>
                  View bag
                </Link>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
