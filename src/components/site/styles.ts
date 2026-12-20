/** Shared button class strings, usable on <button>, <a> and <Link>. */
const base =
  "inline-flex h-12 cursor-pointer items-center justify-center gap-3 px-7 text-[0.6875rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50";

export const btn = {
  primary: `${base} bg-primary text-primary-foreground hover:bg-bronze-deep`,
  outline: `${base} border border-foreground text-foreground hover:bg-foreground hover:text-background`,
  light: `${base} bg-ink-foreground text-ink hover:bg-bronze`,
  ghostLight: `${base} border border-ink-foreground/50 text-ink-foreground hover:bg-ink-foreground hover:text-ink`,
} as const;

/** Text link with an arrow, used for secondary actions. */
export const textLink =
  "link-line inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.2em]";

export const fieldInput =
  "h-12 rounded-none border-input bg-transparent px-4 text-base shadow-none focus-visible:ring-0 focus-visible:border-foreground md:text-sm";
