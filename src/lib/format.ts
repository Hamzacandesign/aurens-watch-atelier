const eur = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

/** Formats a whole-euro amount, e.g. 1480 -> "€1,480". */
export function formatPrice(amount: number): string {
  return eur.format(amount);
}
