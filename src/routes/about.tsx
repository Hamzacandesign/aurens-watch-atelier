import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import movement from "@/assets/movement.webp.asset.json";
import workbench from "@/assets/workbench.webp.asset.json";
import { btn } from "@/components/site/styles";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Craftsmanship — AUREN" },
      {
        name: "description",
        content:
          "The ideas behind AUREN, a fictional watch house: proportion, material and legibility, and how an AUREN watch would be made.",
      },
      { property: "og:title", content: "Craftsmanship — AUREN" },
      {
        property: "og:description",
        content:
          "Proportion, material and legibility: the design principles of a fictional watch house.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const principles = [
  {
    title: "Proportion",
    body: "Case, dial and lugs are drawn together, so a 38 millimetre watch wears like one. Nothing is scaled up to look more expensive.",
  },
  {
    title: "Material",
    body: "Steel, sapphire and leather, each left to look like itself. Finishes are chosen for how they age, not only for how they photograph.",
  },
  {
    title: "Legibility",
    body: "The time should be readable in a glance and in poor light. Any element that slows that down is removed.",
  },
] as const;

const steps = [
  {
    title: "Drawing",
    body: "Each watch begins as a full-size line drawing. Proportions are settled on paper before any surface is modelled.",
  },
  {
    title: "Machining",
    body: "Cases are cut from solid steel bar, then brushed and polished by hand in alternating surfaces.",
  },
  {
    title: "Assembly",
    body: "A single watchmaker assembles the movement, fits the dial and hands, and cases the watch from start to finish.",
  },
  {
    title: "Regulation",
    body: "The finished watch is regulated in several positions and observed over a number of days before it leaves the bench.",
  },
] as const;

function About() {
  return (
    <>
      <section className="container-site pb-16 pt-14 md:pb-24 md:pt-24">
        <p className="eyebrow text-bronze-deep">The house and the craft</p>
        <h1 className="display mt-5 max-w-5xl text-5xl md:text-7xl lg:text-8xl">
          Fewer parts on the dial. More hours at the bench.
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <p className="text-sm leading-relaxed text-muted-foreground md:col-span-5 md:col-start-7 md:text-base">
            AUREN is a fictional watch house, imagined for this demonstration. It has no founding
            date and no archive to quote. What it has is a point of view about how a mechanical
            watch should be drawn, made and worn, set out on this page.
          </p>
        </div>
      </section>

      <figure className="relative">
        <img
          src={workbench.url}
          alt="A watchmaker's bench with tweezers, a loupe, screwdrivers and an open watch case on a leather mat"
          width={1792}
          height={1008}
          fetchPriority="high"
          className="h-[60vh] min-h-[22rem] w-full object-cover md:h-[80vh]"
        />
        <figcaption className="container-site mt-3 text-xs text-muted-foreground">
          Illustrative image, generated for this concept.
        </figcaption>
      </figure>

      <section aria-labelledby="principles-heading" className="container-site py-24 md:py-36">
        <h2 id="principles-heading" className="eyebrow text-bronze-deep">
          Three principles
        </h2>
        <ol className="mt-10 grid border-t border-border md:grid-cols-3 md:divide-x md:divide-border">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="reveal border-b border-border py-10 md:border-b-0 md:px-10 md:first:pl-0 md:last:pr-0"
            >
              <p className="eyebrow text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-6 text-4xl md:text-5xl">{p.title}</h3>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
                {p.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="making-heading" className="bg-ink text-ink-foreground">
        <div className="container-site grid gap-12 py-24 md:grid-cols-12 md:gap-10 md:py-36">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-32">
              <img
                src={movement.url}
                alt="Close view of a mechanical movement with striped bridges and a gold balance wheel"
                width={1152}
                height={1440}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="eyebrow text-bronze">The making</p>
            <h2 id="making-heading" className="display mt-5 text-4xl md:text-6xl">
              How an AUREN watch would be made.
            </h2>
            <ol className="mt-12">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="reveal grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-t border-ink-foreground/20 py-9"
                >
                  <span className="eyebrow pt-2 text-bronze">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="display text-3xl md:text-4xl">{s.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted md:text-base">
                      {s.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="border-t border-ink-foreground/20 pt-6 text-xs leading-relaxed text-ink-muted">
              This process is a description of intent for a fictional brand, not a claim about a
              real workshop.
            </p>
          </div>
        </div>
      </section>

      <section className="container-site flex flex-col items-start gap-8 py-24 md:flex-row md:items-end md:justify-between md:py-32">
        <h2 className="display max-w-2xl text-4xl md:text-6xl">
          See how the principles look on the wrist.
        </h2>
        <Link to="/watches" className={btn.primary}>
          Explore the watches <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </section>
    </>
  );
}
