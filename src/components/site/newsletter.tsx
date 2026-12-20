import { useState } from "react";

import { Input } from "@/components/ui/input";

import { btn } from "./styles";

/** Sign-up form with a simulated submission: nothing is sent or stored. */
export function Newsletter() {
  const [done, setDone] = useState(false);

  return (
    <section aria-labelledby="newsletter-heading" className="border-t border-border">
      <div className="container-site grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-6">
          <p className="eyebrow text-bronze-deep">Correspondence</p>
          <h2 id="newsletter-heading" className="display mt-5 text-4xl md:text-6xl">
            Notes from the bench, a few times a year.
          </h2>
        </div>
        <div className="md:col-span-5 md:col-start-8 md:self-end">
          {done ? (
            <p role="status" className="border-l border-bronze pl-5 text-sm leading-relaxed">
              Thank you. This sign-up is simulated: your address was not sent anywhere and has not
              been stored.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
            >
              <label htmlFor="newsletter-email" className="eyebrow text-muted-foreground">
                Email address
              </label>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:gap-0">
                <Input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="off"
                  placeholder="name@example.com"
                  className="h-12 flex-1 rounded-none border-foreground bg-transparent px-4 text-base shadow-none focus-visible:ring-0 sm:border-r-0 md:text-sm"
                />
                <button type="submit" className={btn.primary}>
                  Subscribe
                </button>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Demonstration form. Submitting shows a confirmation only; no email is collected.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
