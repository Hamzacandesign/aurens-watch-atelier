import atlasChrono from "@/assets/atlas-chrono.webp.asset.json";
import atlasChrono2 from "@/assets/atlas-chrono-2.webp.asset.json";
import atlasDiver from "@/assets/atlas-diver.webp.asset.json";
import atlasDiver2 from "@/assets/atlas-diver-2.webp.asset.json";
import meridianIvory from "@/assets/meridian-ivory.webp.asset.json";
import meridianIvory2 from "@/assets/meridian-ivory-2.webp.asset.json";
import meridianOnyx from "@/assets/meridian-onyx.webp.asset.json";
import meridianOnyx2 from "@/assets/meridian-onyx-2.webp.asset.json";
import vesperChampagne from "@/assets/vesper-champagne.webp.asset.json";
import vesperChampagne2 from "@/assets/vesper-champagne-2.webp.asset.json";
import vesperSlate from "@/assets/vesper-slate.webp.asset.json";
import vesperSlate2 from "@/assets/vesper-slate-2.webp.asset.json";

/**
 * AUREN is a fictional brand. Every product, price and specification in this
 * file is illustrative sample content for a demonstration project.
 */

export type CollectionId = "meridian" | "atlas" | "vesper";

export interface Collection {
  id: CollectionId;
  name: string;
  descriptor: string;
  blurb: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductVariant {
  id: string;
  label: string;
  /** Added to the base price, in whole euros. */
  priceDelta: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  reference: string;
  collection: CollectionId;
  /** Base price in whole euros. */
  price: number;
  tagline: string;
  description: string;
  images: [ProductImage, ...ProductImage[]];
  dialColour: string;
  strapMaterial: string;
  caseDimensions: string;
  /** Illustrative only; not measurements of a real watch. */
  specs: ProductSpec[];
  variantLabel: string;
  variants: [ProductVariant, ...ProductVariant[]];
}

export const collections: Collection[] = [
  {
    id: "meridian",
    name: "Meridian",
    descriptor: "Everyday dress",
    blurb: "A slim round case, a small seconds and nothing that asks for attention.",
  },
  {
    id: "atlas",
    name: "Atlas",
    descriptor: "Tool and sport",
    blurb: "Brushed steel, legible dials and cases built to be worn hard.",
  },
  {
    id: "vesper",
    name: "Vesper",
    descriptor: "Evening",
    blurb: "Thin, quiet watches that slip under a cuff and stay there.",
  },
];

const W = 1152;
const H = 1440;

const strapLengths: [ProductVariant, ...ProductVariant[]] = [
  { id: "regular", label: "Regular strap · 115 / 75 mm", priceDelta: 0 },
  { id: "short", label: "Short strap · 105 / 70 mm", priceDelta: 0 },
  { id: "long", label: "Long strap · 125 / 80 mm", priceDelta: 0 },
];

export const products: Product[] = [
  {
    id: "p-meridian-ivory",
    slug: "meridian-38-ivory",
    name: "Meridian 38 Ivory",
    reference: "AU-M38-01",
    collection: "meridian",
    price: 1480,
    tagline: "The founding proportion: 38 millimetres, a small seconds, an ivory dial.",
    description:
      "Meridian is the watch the rest of the collection is measured against. A matte ivory dial carries slender applied batons and leaf hands, with a recessed small seconds at six. The polished steel case is slim enough to disappear under a shirt cuff and the tan leather strap is left to darken with wear.",
    images: [
      {
        src: meridianIvory.url,
        alt: "Meridian 38 Ivory, front view: ivory dial, steel case and tan leather strap",
        width: W,
        height: H,
      },
      {
        src: meridianIvory2.url,
        alt: "Meridian 38 Ivory worn on a wrist beside a linen shirt cuff",
        width: W,
        height: H,
      },
    ],
    dialColour: "Matte ivory",
    strapMaterial: "Tan vegetable-tanned leather",
    caseDimensions: "38 mm diameter · 8.9 mm height · 45 mm lug to lug",
    specs: [
      { label: "Movement", value: "Hand-wound mechanical, small seconds" },
      { label: "Power reserve", value: "Approx. 42 hours" },
      { label: "Case", value: "Polished stainless steel" },
      { label: "Crystal", value: "Domed sapphire" },
      { label: "Water resistance", value: "3 bar / 30 m" },
      { label: "Lug width", value: "19 mm" },
    ],
    variantLabel: "Strap length",
    variants: strapLengths,
  },
  {
    id: "p-meridian-onyx",
    slug: "meridian-38-onyx",
    name: "Meridian 38 Onyx",
    reference: "AU-M38-02",
    collection: "meridian",
    price: 1480,
    tagline: "The same case, turned to evening: matte black and polished steel.",
    description:
      "Onyx keeps every line of the Meridian and reverses its light. The dial is a deep matte black that swallows reflections, so the polished batons and leaf hands read at a glance. It is paired with a smooth black calf strap with tonal stitching.",
    images: [
      {
        src: meridianOnyx.url,
        alt: "Meridian 38 Onyx, front view: black dial, steel case and black leather strap",
        width: W,
        height: H,
      },
      {
        src: meridianOnyx2.url,
        alt: "Meridian 38 Onyx resting on dark slate, showing the case profile",
        width: W,
        height: H,
      },
    ],
    dialColour: "Matte black",
    strapMaterial: "Black calf leather",
    caseDimensions: "38 mm diameter · 8.9 mm height · 45 mm lug to lug",
    specs: [
      { label: "Movement", value: "Hand-wound mechanical, small seconds" },
      { label: "Power reserve", value: "Approx. 42 hours" },
      { label: "Case", value: "Polished stainless steel" },
      { label: "Crystal", value: "Domed sapphire" },
      { label: "Water resistance", value: "3 bar / 30 m" },
      { label: "Lug width", value: "19 mm" },
    ],
    variantLabel: "Strap length",
    variants: strapLengths,
  },
  {
    id: "p-atlas-diver",
    slug: "atlas-diver-40-navy",
    name: "Atlas Diver 40 Navy",
    reference: "AU-A40-01",
    collection: "atlas",
    price: 1950,
    tagline: "A dive watch drawn with restraint: navy sunburst, brushed steel.",
    description:
      "The Atlas Diver is built around legibility. Round and baton markers sit on a navy sunburst dial, framed by a unidirectional bezel with a matching insert. The brushed case and three-link bracelet are finished to hide the marks of real use rather than to avoid them.",
    images: [
      {
        src: atlasDiver.url,
        alt: "Atlas Diver 40 Navy, front view: navy dial and bezel on a steel bracelet",
        width: W,
        height: H,
      },
      {
        src: atlasDiver2.url,
        alt: "Atlas Diver 40 Navy on wet sea rock with water droplets",
        width: W,
        height: H,
      },
    ],
    dialColour: "Navy sunburst",
    strapMaterial: "Brushed stainless steel bracelet",
    caseDimensions: "40 mm diameter · 12.4 mm height · 47 mm lug to lug",
    specs: [
      { label: "Movement", value: "Automatic mechanical" },
      { label: "Power reserve", value: "Approx. 60 hours" },
      { label: "Case", value: "Brushed stainless steel, screw-down crown" },
      { label: "Bezel", value: "Unidirectional, 120 clicks" },
      { label: "Crystal", value: "Flat sapphire" },
      { label: "Water resistance", value: "20 bar / 200 m" },
    ],
    variantLabel: "Configuration",
    variants: [
      { id: "bracelet", label: "Steel bracelet", priceDelta: 0 },
      { id: "bracelet-rubber", label: "Steel bracelet + spare navy rubber strap", priceDelta: 90 },
    ],
  },
  {
    id: "p-atlas-chrono",
    slug: "atlas-chronograph-41-forest",
    name: "Atlas Chronograph 41 Forest",
    reference: "AU-A41-02",
    collection: "atlas",
    price: 2640,
    tagline: "Two registers, pump pushers and a forest green dial.",
    description:
      "A two-register chronograph in the classic layout: running seconds at nine, a thirty-minute counter at three and a tachymeter scale on the outer ring. The forest green sunburst dial shifts from near-black to bright moss as the light moves across it.",
    images: [
      {
        src: atlasChrono.url,
        alt: "Atlas Chronograph 41 Forest, front view: green dial with two subdials on a brown leather strap",
        width: W,
        height: H,
      },
      {
        src: atlasChrono2.url,
        alt: "Atlas Chronograph 41 Forest resting on tan leather driving gloves",
        width: W,
        height: H,
      },
    ],
    dialColour: "Forest green sunburst",
    strapMaterial: "Dark brown leather, cream stitching",
    caseDimensions: "41 mm diameter · 13.6 mm height · 48 mm lug to lug",
    specs: [
      { label: "Movement", value: "Hand-wound mechanical chronograph" },
      { label: "Power reserve", value: "Approx. 48 hours" },
      { label: "Case", value: "Brushed stainless steel, pump pushers" },
      { label: "Functions", value: "Hours, minutes, small seconds, 30-minute counter" },
      { label: "Crystal", value: "Box sapphire" },
      { label: "Water resistance", value: "5 bar / 50 m" },
    ],
    variantLabel: "Strap length",
    variants: strapLengths,
  },
  {
    id: "p-vesper-champagne",
    slug: "vesper-rectangle-champagne",
    name: "Vesper Rectangle Champagne",
    reference: "AU-V26-01",
    collection: "vesper",
    price: 1720,
    tagline: "A rectangular case, Roman numerals and blued hands.",
    description:
      "The Vesper Rectangle is the most formal watch in the collection. A champagne satin dial with printed Roman numerals sits in a slim gold-tone case, read by a pair of heat-blued sword hands. The burgundy strap is the only strong colour, and it is meant to be.",
    images: [
      {
        src: vesperChampagne.url,
        alt: "Vesper Rectangle Champagne, front view: rectangular gold-tone case, champagne dial and burgundy strap",
        width: W,
        height: H,
      },
      {
        src: vesperChampagne2.url,
        alt: "Vesper Rectangle Champagne worn on a wrist beneath a navy jacket cuff",
        width: W,
        height: H,
      },
    ],
    dialColour: "Champagne satin",
    strapMaterial: "Burgundy calf leather",
    caseDimensions: "26 mm width · 34 mm length · 7.2 mm height",
    specs: [
      { label: "Movement", value: "Hand-wound mechanical" },
      { label: "Power reserve", value: "Approx. 38 hours" },
      { label: "Case", value: "Gold-tone PVD on stainless steel" },
      { label: "Hands", value: "Heat-blued steel" },
      { label: "Crystal", value: "Flat sapphire" },
      { label: "Water resistance", value: "3 bar / 30 m" },
    ],
    variantLabel: "Strap length",
    variants: strapLengths,
  },
  {
    id: "p-vesper-slate",
    slug: "vesper-36-slate",
    name: "Vesper 36 Slate",
    reference: "AU-V36-02",
    collection: "vesper",
    price: 1290,
    tagline: "Two hands, twelve dots and a case under seven millimetres.",
    description:
      "Vesper 36 removes everything it can. There is no seconds hand and no numerals: only twelve applied dots on a vertically brushed slate dial. The polished case is the thinnest AUREN draws, carried on a fine Milanese mesh bracelet that adjusts without tools.",
    images: [
      {
        src: vesperSlate.url,
        alt: "Vesper 36 Slate, front view: slate grey dial with dot markers on a steel mesh bracelet",
        width: W,
        height: H,
      },
      {
        src: vesperSlate2.url,
        alt: "Vesper 36 Slate draped over a travertine block, showing the thin case",
        width: W,
        height: H,
      },
    ],
    dialColour: "Brushed slate grey",
    strapMaterial: "Steel Milanese mesh",
    caseDimensions: "36 mm diameter · 6.8 mm height · 42 mm lug to lug",
    specs: [
      { label: "Movement", value: "Hand-wound mechanical, two hands" },
      { label: "Power reserve", value: "Approx. 40 hours" },
      { label: "Case", value: "Polished stainless steel" },
      { label: "Bracelet", value: "Milanese mesh, sliding clasp" },
      { label: "Crystal", value: "Flat sapphire" },
      { label: "Water resistance", value: "3 bar / 30 m" },
    ],
    variantLabel: "Caseback",
    variants: [
      { id: "closed", label: "Closed steel caseback", priceDelta: 0 },
      { id: "display", label: "Sapphire display caseback", priceDelta: 160 },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getCollection(id: CollectionId): Collection {
  return collections.find((c) => c.id === id) ?? { id, name: id, descriptor: "", blurb: "" };
}

/** Same collection first, then the rest, never the product itself. */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const others = products.filter((p) => p.id !== product.id);
  const same = others.filter((p) => p.collection === product.collection);
  const rest = others.filter((p) => p.collection !== product.collection);
  return [...same, ...rest].slice(0, limit);
}
