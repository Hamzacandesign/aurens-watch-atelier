import { Link } from "@tanstack/react-router";

import { collections } from "@/data/products";

const linkClass = "link-line text-sm text-ink-muted hover:text-ink-foreground";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p className="font-display text-3xl tracking-[0.42em]">AUREN</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-muted">
            A fictional watch house imagined as a study in proportion, material and restraint.
          </p>
        </div>
        <nav aria-label="Shop" className="md:col-span-2">
          <h2 className="eyebrow text-bronze">Shop</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link to="/watches" className={linkClass}>
                All watches
              </Link>
            </li>
            {collections.map((c) => (
              <li key={c.id}>
                <Link to="/watches" search={{ collection: c.id }} className={linkClass}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="House" className="md:col-span-2">
          <h2 className="eyebrow text-bronze">House</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link to="/about" className={linkClass}>
                Craftsmanship
              </Link>
            </li>
            <li>
              <Link to="/contact" className={linkClass}>
                Contact & FAQ
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Your selection" className="md:col-span-3">
          <h2 className="eyebrow text-bronze">Your selection</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link to="/bag" className={linkClass}>
                Bag
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className={linkClass}>
                Wishlist
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-ink-foreground/15">
        <div className="container-site flex flex-col gap-2 py-6 text-xs leading-relaxed text-ink-muted md:flex-row md:justify-between">
          <p>
            Demonstration project. AUREN, its watches, prices and specifications are fictional and
            nothing is for sale.
          </p>
          <p>Photography generated for this concept.</p>
        </div>
      </div>
    </footer>
  );
}
