import type { ReactNode } from "react";

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action: ReactNode;
}) {
  return (
    <div className="flex flex-col items-start border-t border-border py-16 md:py-24">
      <h2 className="display text-4xl md:text-5xl">{title}</h2>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">{body}</p>
      <div className="mt-8">{action}</div>
    </div>
  );
}

/** Standard page heading block used by the inner pages. */
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="container-site pb-10 pt-14 md:pb-14 md:pt-24">
      <p className="eyebrow text-bronze-deep">{eyebrow}</p>
      <h1 className="display mt-5 text-5xl md:text-7xl lg:text-8xl">{title}</h1>
      {children ? (
        <div className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function DemoNotice({ children }: { children: ReactNode }) {
  return (
    <p
      role="note"
      className="border-l-2 border-bronze bg-secondary px-5 py-4 text-sm leading-relaxed"
    >
      <span className="eyebrow mr-2 text-bronze-deep">Demonstration</span>
      {children}
    </p>
  );
}
