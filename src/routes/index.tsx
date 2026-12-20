import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import campaign from "@/assets/campaign.webp.asset.json";
import hero from "@/assets/hero.webp.asset.json";
import movement from "@/assets/movement.webp.asset.json";
import { DialSelector } from "@/components/site/dial-selector";
import { Newsletter } from "@/components/site/newsletter";
import { btn, textLink } from "@/components/site/styles";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { collections, getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AUREN — Mechanical watches, quietly made" },
      {
        name: "description",
        content:
          "Six mechanical watches across three collections. AUREN is a fictional watch house created as a design and e-commerce demonstration.",
      },
      { property: "og:title", content: "AUREN — Mechanical watches, quietly made" },
      {
        property: "og:description",
        content:
          "Six mechanical watches across three collections, from a fictional watch house created as a design demonstration.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const craftDetails = [
  {
    title: "Finishing you rarely see",
    body: "Bridges are striped, edges bevelled and screw heads polished, including the surfaces that sit beneath the dial.",
  },
  {
    title: "A balance set by hand",
    body: "Each movement is regulated in several positions before casing, then checked again once the watch is closed.",
  },
  {
    title: "Sapphire on both sides",
    body: "Where a display caseback is offered, the crystal is treated against reflections so the movement reads clearly.",
  },
  {
    title: "Cases cut from solid steel",
    body: "Cases are machined from 316L steel bar, then brushed and polished in alternating surfaces to define each line.",
  },
] as const;

const collectionImage: Record<string, { slug: string; index: number }> = {
  meridian: { slug: "meridian-38-onyx", index: 1 },
  atlas: { slug: "atlas-diver-40-navy", index: 1 },
  vesper: { slug: "vesper-36-slate", index: 1 },
};

const tileLayout = ["md:col-span-5", "md:col-span-4 md:mt-32", "md:col-span-3 md:mt-12"] as const;

function Index() {
  const chrono = getProductBySlug("atlas-chronograph-41-forest");
  const ivory = getProductBySlug("meridian-38-ivory");

  return (
    <>
      {/* 1. Cinematic opening */}
      <section
        aria-labelledby="hero-heading"
        className="relative -mt-16 flex min-h-[38rem] items-end overflow-hidden bg-ink text-ink-foreground h-[calc(100svh-2rem)] max-h-[60rem]"
      >
        <img
          src={hero.url}
          alt="Meridian 38 Ivory lying on dark stone in a beam of warm light"
          width={1792}
          height={1008}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[76%_center] md:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-ink/40 md:bg-linear-to-r md:from-ink/70 md:via-ink/10 md:to-transparent"
        />
        <div className="container-site relative pb-14 md:pb-24">
          <p className="eyebrow text-bronze">The Meridian collection</p>
          <h1
            id="hero-heading"
            className="display mt-5 max-w-[11ch] text-6xl sm:text-7xl md:text-8xl lg:text-[8.5rem]"
          >
            Time, <em className="italic">quietly</em> kept.
          </h1>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-muted md:text-base">
            Mechanical watches drawn around proportion rather than ornament.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/watches" className={btn.light}>
              Explore the collection <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
            <Link to="/about" className={btn.ghostLight}>
              The craft
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Statement */}
      <section className="container-site py-24 md:py-36">
        <p className="display reveal mx-auto max-w-5xl text-center text-4xl md:text-6xl lg:text-7xl">
          Six watches. Three collections.{" "}
          <span className="text-bronze-deep italic">Nothing superfluous.</span>
        </p>
      </section>

      {/* 3. Featured collection: choose a dial */}
      <section aria-labelledby="featured-heading" className="container-site pb-24 md:pb-36">
        <div className="mb-10 flex items-end justify-between gap-6 border-b border-border pb-6">
          <div>
            <p className="eyebrow text-bronze-deep">The collection</p>
            <h2 id="featured-heading" className="display mt-4 text-4xl md:text-5xl">
              Choose a dial
            </h2>
          </div>
          <Link to="/watches" className={`${textLink} shrink-0`}>
            All watches <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
        <DialSelector />
      </section>

      {/* 4. Editorial introduction */}
      <section aria-labelledby="intro-heading" className="bg-secondary">
        <div className="container-site grid gap-12 py-24 md:grid-cols-12 md:gap-8 md:py-36">
          {ivory?.images[1] ? (
            <div className="reveal md:col-span-5 md:-mt-52">
              <img
                src={ivory.images[1].src}
                alt={ivory.images[1].alt}
                width={ivory.images[1].width}
                height={ivory.images[1].height}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <p className="eyebrow mt-4 text-muted-foreground">Meridian 38 Ivory</p>
            </div>
          ) : null}
          <div className="md:col-span-6 md:col-start-7 md:self-center">
            <p className="eyebrow text-bronze-deep">The house</p>
            <h2 id="intro-heading" className="display mt-5 text-4xl md:text-6xl">
              A watch should take less attention than it gives back.
            </h2>
            <div className="mt-8 max-w-lg space-y-5 text-sm leading-relaxed text-muted-foreground md:text-base">
              <p>
                AUREN is an imagined watch house built on a simple idea: remove what a watch does
                not need, then spend the time saved on what remains. Slim cases, legible dials and
                movements worth looking at.
              </p>
              <p>
                Every watch on this site is fictional, created to explore how a small, considered
                collection could be presented and sold online.
              </p>
            </div>
            <Link to="/about" className={`${textLink} mt-10`}>
              Read about the craft <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Collection discovery */}
      <section aria-labelledby="collections-heading" className="py-24 md:py-36">
        <div className="container-site">
          <p className="eyebrow text-bronze-deep">Three collections</p>
          <h2 id="collections-heading" className="display mt-4 max-w-2xl text-4xl md:text-6xl">
            For the desk, the water and the evening.
          </h2>
        </div>
        <ul className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:container-site md:grid md:grid-cols-12 md:gap-6 md:overflow-visible md:pb-0">
          {collections.map((c, i) => {
            const ref = collectionImage[c.id];
            const image = ref ? getProductBySlug(ref.slug)?.images[ref.index] : undefined;
            return (
              <li
                key={c.id}
                className={`w-[78vw] shrink-0 snap-center md:w-auto ${tileLayout[i] ?? ""}`}
              >
                <Link to="/watches" search={{ collection: c.id }} className="group block">
                  <div className="aspect-[4/5] overflow-hidden bg-surface">
                    {image ? (
                      <img
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                      />
                    ) : null}
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-border pb-4">
                    <h3 className="display text-3xl md:text-4xl">{c.name}</h3>
                    <p className="eyebrow text-muted-foreground">{c.descriptor}</p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.blurb}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 6. Craftsmanship showcase */}
      <section aria-labelledby="craft-heading" className="bg-ink text-ink-foreground">
        <div className="container-site grid gap-12 py-24 md:grid-cols-12 md:gap-10 md:py-36">
          <div className="md:col-span-6 lg:col-span-5">
            <p className="eyebrow text-bronze">Craftsmanship</p>
            <h2 id="craft-heading" className="display mt-5 text-4xl md:text-6xl">
              The part you see least is finished most.
            </h2>
            <Accordion
              type="single"
              collapsible
              defaultValue="item-0"
              className="mt-10 border-t border-ink-foreground/20"
            >
              {craftDetails.map((d, i) => (
                <AccordionItem
                  key={d.title}
                  value={`item-${i}`}
                  className="border-ink-foreground/20"
                >
                  <AccordionTrigger className="gap-5 py-5 text-left hover:no-underline [&>svg]:text-bronze">
                    <span className="flex items-baseline gap-5">
                      <span className="eyebrow text-bronze">{String(i + 1).padStart(2, "0")}</span>
                      <span className="display text-2xl">{d.title}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-11 text-sm leading-relaxed text-ink-muted">
                    {d.body}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Link to="/about" className={`${btn.ghostLight} mt-10`}>
              Inside the workshop
            </Link>
          </div>
          <div className="reveal md:col-span-6 lg:col-span-6 lg:col-start-7">
            <img
              src={movement.url}
              alt="Close view of a mechanical movement with striped bridges, a gold balance wheel and ruby jewels"
              width={1152}
              height={1440}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <p className="mt-4 text-xs text-ink-muted">
              Illustrative image of a mechanical movement.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Full-width campaign */}
      <section
        aria-labelledby="campaign-heading"
        className="relative flex min-h-[34rem] items-end overflow-hidden bg-ink text-ink-foreground md:min-h-[46rem]"
      >
        <img
          src={campaign.url}
          alt="A man leaning on the rail of a sailing boat at dusk, wearing the Atlas Diver 40 Navy"
          width={1792}
          height={1008}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ink/75 via-transparent to-transparent"
        />
        <div className="container-site relative flex flex-col gap-6 pb-12 md:flex-row md:items-end md:justify-between md:pb-16">
          <div>
            <p className="eyebrow text-bronze">Atlas Diver 40 Navy</p>
            <h2 id="campaign-heading" className="display mt-4 max-w-xl text-5xl md:text-7xl">
              Made for the hours offshore.
            </h2>
          </div>
          <Link
            to="/watches/$slug"
            params={{ slug: "atlas-diver-40-navy" }}
            className={`${btn.light} self-start md:self-auto`}
          >
            Discover the Diver
          </Link>
        </div>
      </section>

      {/* 8. Featured product story */}
      {chrono?.images[1] ? (
        <section aria-labelledby="story-heading" className="container-site py-24 md:py-36">
          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5 md:self-end">
              <p className="eyebrow text-bronze-deep">In focus · {chrono.reference}</p>
              <h2 id="story-heading" className="display mt-5 text-5xl md:text-7xl">
                {chrono.name}
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                {chrono.description}
              </p>
              <dl className="mt-10 grid grid-cols-3 divide-x divide-border border-y border-border">
                {[
                  ["Case", "41 mm"],
                  ["Reserve", "48 h"],
                  ["Price", formatPrice(chrono.price)],
                ].map(([label, value]) => (
                  <div key={label} className="px-4 py-5 first:pl-0">
                    <dt className="eyebrow text-muted-foreground">{label}</dt>
                    <dd className="display mt-2 text-2xl tabular-nums md:text-3xl">{value}</dd>
                  </div>
                ))}
              </dl>
              <Link
                to="/watches/$slug"
                params={{ slug: chrono.slug }}
                className={`${btn.primary} mt-10`}
              >
                View the Chronograph <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="reveal md:col-span-6 md:col-start-7">
              <img
                src={chrono.images[1].src}
                alt={chrono.images[1].alt}
                width={chrono.images[1].width}
                height={chrono.images[1].height}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* 9. Newsletter (simulated) */}
      <Newsletter />
    </>
  );
}
