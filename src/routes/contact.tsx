import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { DemoNotice, PageIntro } from "@/components/site/empty-state";
import { btn, fieldInput } from "@/components/site/styles";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & FAQ — AUREN" },
      {
        name: "description",
        content:
          "Questions about the AUREN demonstration shop: whether the watches are real, how the checkout works and where your bag is stored.",
      },
      { property: "og:title", content: "Contact & FAQ — AUREN" },
      {
        property: "og:description",
        content: "Answers about the AUREN demonstration shop and a simulated contact form.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const faqs = [
  {
    q: "Is AUREN a real watch brand?",
    a: "No. AUREN is a fictional brand created for this demonstration. The watches, prices, reference numbers and specifications are illustrative.",
  },
  {
    q: "Can I actually buy a watch here?",
    a: "No. You can add watches to the bag and complete the checkout, but it is a simulation. No payment is taken and nothing is shipped.",
  },
  {
    q: "Where are my bag and wishlist stored?",
    a: "Only in this browser, using local storage. They are not sent to a server and you can clear them by emptying the bag or clearing your browser data.",
  },
  {
    q: "What happens to the details in the checkout form?",
    a: "Nothing. The form is pre-filled with fictional sample details and whatever is in it is discarded when the demo order is placed.",
  },
  {
    q: "Are the photographs of real watches?",
    a: "No. The imagery was generated for this concept and does not show products that exist.",
  },
  {
    q: "Does the contact form send a message?",
    a: "No. Submitting it shows a confirmation on screen only. Nothing is sent or stored.",
  },
] as const;

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageIntro eyebrow="Contact and questions" title="At your service, in principle.">
        <p>
          AUREN is a demonstration project, so there is no boutique to visit and no concierge to
          call. The answers below explain how the site works.
        </p>
      </PageIntro>

      <div className="container-site grid gap-16 pb-24 md:pb-36 lg:grid-cols-12 lg:gap-10">
        <section aria-labelledby="faq-heading" className="lg:col-span-7">
          <h2 id="faq-heading" className="eyebrow text-bronze-deep">
            Frequently asked
          </h2>
          <Accordion type="single" collapsible className="mt-6 border-t border-border">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="gap-6 py-6 text-left hover:no-underline">
                  <span className="display text-2xl md:text-3xl">{f.q}</span>
                </AccordionTrigger>
                <AccordionContent className="max-w-xl pb-7 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section aria-labelledby="contact-heading" className="lg:col-span-4 lg:col-start-9">
          <h2 id="contact-heading" className="eyebrow text-bronze-deep">
            Write to us
          </h2>
          <dl className="mt-6 space-y-4 border-y border-border py-6 text-sm">
            <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4">
              <dt className="text-muted-foreground">Email</dt>
              <dd>hello@auren.example</dd>
            </div>
            <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4">
              <dt className="text-muted-foreground">Atelier</dt>
              <dd>1 Example Street, Demoville</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-muted-foreground">
            Fictional contact details, for layout only.
          </p>

          {sent ? (
            <div className="mt-8" role="status">
              <DemoNotice>
                Thank you. This form is simulated: your message was not sent and has not been
                stored.
              </DemoNotice>
              <button
                type="button"
                className={`${btn.outline} mt-6`}
                onClick={() => setSent(false)}
              >
                Write another
              </button>
            </div>
          ) : (
            <form
              className="mt-8 grid gap-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div>
                <Label htmlFor="contact-name" className="eyebrow text-muted-foreground">
                  Name
                </Label>
                <Input
                  id="contact-name"
                  required
                  maxLength={100}
                  autoComplete="off"
                  className={`${fieldInput} mt-2`}
                />
              </div>
              <div>
                <Label htmlFor="contact-email" className="eyebrow text-muted-foreground">
                  Email
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={255}
                  autoComplete="off"
                  className={`${fieldInput} mt-2`}
                />
              </div>
              <div>
                <Label htmlFor="contact-message" className="eyebrow text-muted-foreground">
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  required
                  maxLength={1000}
                  rows={5}
                  className="mt-2 rounded-none border-input bg-transparent px-4 py-3 text-base shadow-none focus-visible:border-foreground focus-visible:ring-0 md:text-sm"
                />
              </div>
              <button type="submit" className={btn.primary}>
                Send (simulated)
              </button>
              <p className="text-xs text-muted-foreground">
                Demonstration form. Nothing you type here is sent or stored.
              </p>
            </form>
          )}
        </section>
      </div>
    </>
  );
}
