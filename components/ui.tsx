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

type Card = { icon?: LucideIcon; tag?: string; title: string; description: string };

export function Cards({ items }: { items: Card[] }) {
  return (
    <div className="cards">
      {items.map(({ icon: Icon, tag, title, description }) => (
        <article key={title} className="panel card reveal">
          {Icon && <Icon className="card-icon" aria-hidden="true" />}
          <h3>{title}</h3>
          <p>{description}</p>
          {tag && <span>{tag}</span>}
        </article>
      ))}
    </div>
  );
}

type Action = { label: string; href: string };

export function Cta({ title, description, primary, secondary }: { title: string; description: string; primary: Action; secondary?: Action }) {
  return (
    <section className="short" data-shape="bulb" data-x="0.5" data-alpha="0.14">
      <div className="full center">
        <h2 className="reveal">{title}</h2>
        <p className="lead reveal">{description}</p>
        <div className="actions reveal">
          <Link className="btn primary magnetic" href={primary.href}>{primary.label} →</Link>
          {secondary && <Link className="btn" href={secondary.href}>{secondary.label}</Link>}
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
