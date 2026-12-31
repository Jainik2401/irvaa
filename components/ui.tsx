import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/** Eyebrow plus heading; put the emphasised words in <em>. */
export function Heading({ eyebrow, children, as: Tag = "h2" }: { eyebrow?: string; children: ReactNode; as?: "h1" | "h2" }) {
  return (
    <>
      {eyebrow && <p className="eyebrow reveal">{eyebrow}</p>}
      <Tag className="reveal">{children}</Tag>
    </>
  );
}

/** Text on one side, illustration on the other. */
export function Duo({ children, art, flip, id }: { children: ReactNode; art: ReactNode; flip?: boolean; id?: string }) {
  return (
    <section id={id}>
      <div className={`duo${flip ? " flip" : ""}`}>
        <div>{children}</div>
        {art}
      </div>
    </section>
  );
}

type Card = { icon?: LucideIcon; tag?: string; title: string; description: string };

export function Cards({ items }: { items: Card[] }) {
  return (
    <div className="cards">
      {items.map(({ icon: Icon, tag, title, description }) => (
        <article key={title} className="panel card reveal">
          {Icon && <span className="card-icon"><Icon aria-hidden="true" /></span>}
          <h3>{title}</h3>
          <p>{description}</p>
          {tag && <small>{tag}</small>}
        </article>
      ))}
    </div>
  );
}

type Action = { label: string; href: string };

export function Cta({ title, description, primary, secondary }: { title: string; description: string; primary: Action; secondary?: Action }) {
  return (
    <section>
      <div className="full cta reveal">
        <h2>{title}</h2>
        <p className="lead">{description}</p>
        <div className="actions">
          <Link className="btn primary magnetic" href={primary.href}>{primary.label} →</Link>
          {secondary && <Link className="btn magnetic" href={secondary.href}>{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}

/** Renders `**bold**` segments. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
      )}
    </>
  );
}
