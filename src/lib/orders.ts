import { z } from "zod";

/** The last simulated order, kept in this browser only so the confirmation page can show it. */
const ORDER_KEY = "auren:last-demo-order:v1";

const orderSchema = z.object({
  number: z.string(),
  placedAt: z.string(),
  total: z.number(),
  items: z.array(
    z.object({
      name: z.string(),
      variant: z.string(),
      quantity: z.number(),
      lineTotal: z.number(),
      image: z.string(),
    }),
  ),
});

export type DemoOrder = z.infer<typeof orderSchema>;

export function saveDemoOrder(order: DemoOrder): void {
  try {
    window.localStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch {
    // Ignore: the confirmation page falls back to a generic message.
  }
}

export function loadDemoOrder(): DemoOrder | null {
  try {
    const raw = window.localStorage.getItem(ORDER_KEY);
    if (!raw) return null;
    const parsed = orderSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
