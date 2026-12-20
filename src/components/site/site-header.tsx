import { Link, useLocation } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useShop } from "@/hooks/use-shop";
import { cn } from "@/lib/utils";

const iconButton =
  "relative inline-flex h-11 w-11 cursor-pointer items-center justify-center transition-opacity hover:opacity-60";

function useScrolled(threshold = 16) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function CountBadge({ value }: { value: number }) {
  if (value <= 0) return null;
  return (
    <span
      aria-hidden="true"
      className="absolute right-0.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-bronze px-1 text-[0.625rem] font-semibold leading-none text-ink"
    >
      {value}
    </span>
  );
}

export function SiteHeader() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const scrolled = useScrolled();
  const { count, wishlist, setBagOpen } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  // On the homepage the bar floats over the dark opening image until the page scrolls.
  const overlay = pathname === "/" && !scrolled;

  return (
    <header className="sticky top-0 z-40">
      <p className="eyebrow flex h-8 items-center justify-center bg-ink px-4 text-center text-[0.625rem] text-ink-foreground">
        <span className="sm:hidden">Demonstration project · No real orders</span>
        <span className="hidden sm:inline">
          Demonstration project · AUREN is a fictional brand · No real orders are taken
        </span>
      </p>
      <div
        className={cn(
          "border-b transition-colors duration-500",
          overlay
            ? "border-transparent bg-transparent text-ink-foreground"
            : "border-border bg-background/95 text-foreground backdrop-blur-sm",
        )}
      >
        <div className="container-site grid h-16 grid-cols-[1fr_auto_1fr] items-center">
          <div className="flex items-center">
            <button
              type="button"
              className={cn(iconButton, "-ml-3 lg:hidden")}
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-5 w-5" strokeWidth={1.25} />
            </button>
            <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
              <Link to="/watches" className="eyebrow link-line">
                Watches
              </Link>
              <Link to="/about" className="eyebrow link-line">
                Craftsmanship
              </Link>
              <Link to="/contact" className="eyebrow link-line">
                Contact
              </Link>
            </nav>
          </div>

          <Link
            to="/"
            aria-label="AUREN home"
            className="font-display text-2xl tracking-[0.42em] pl-[0.42em]"
          >
            AUREN
          </Link>

          <div className="-mr-3 flex items-center justify-end">
            <Link
              to="/watches"
              className={cn(iconButton, "hidden sm:inline-flex")}
              aria-label="Search watches"
            >
              <Search className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.25} />
            </Link>
            <Link
              to="/wishlist"
              className={iconButton}
              aria-label={`Wishlist, ${wishlist.length} ${wishlist.length === 1 ? "watch" : "watches"}`}
            >
              <Heart className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.25} />
              <CountBadge value={wishlist.length} />
            </Link>
            <button
              type="button"
              className={iconButton}
              aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
              onClick={() => setBagOpen(true)}
            >
              <ShoppingBag className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.25} />
              <CountBadge value={count} />
            </button>
          </div>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="flex w-full flex-col border-r-0 p-0 sm:max-w-md">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
          <div className="flex h-16 items-center px-6">
            <span className="font-display text-xl tracking-[0.42em]">AUREN</span>
          </div>
          <nav aria-label="Mobile" className="flex flex-1 flex-col px-6 pt-6">
            {(
              [
                ["/", "Home"],
                ["/watches", "Watches"],
                ["/about", "Craftsmanship"],
                ["/contact", "Contact & FAQ"],
                ["/wishlist", "Wishlist"],
                ["/bag", "Bag"],
              ] as const
            ).map(([to, label], i) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-5 border-b border-border py-5"
              >
                <span className="eyebrow w-6 text-bronze-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display text-4xl">{label}</span>
              </Link>
            ))}
          </nav>
          <p className="px-6 pb-8 text-xs leading-relaxed text-muted-foreground">
            AUREN is a fictional watch house. This website is a design and engineering
            demonstration.
          </p>
        </SheetContent>
      </Sheet>
    </header>
  );
}
