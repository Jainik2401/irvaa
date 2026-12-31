import Link from "next/link";
import { legalEntity, type LegalBlock, type LegalDocument } from "@/lib/content/legal";
import { Heading, RichText } from "./ui";

/** Internal paths use client navigation; everything else is a plain link. */
function DocLink({ href, children }: { href: string; children: string }) {
  if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
  return <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>;
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p><RichText text={block.text} /></p>;
    case "subheading":
      return <h3>{block.text}</h3>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return <List>{block.items.map((item) => <li key={item}><RichText text={item} /></li>)}</List>;
    }
    case "details":
      return (
        <dl className={block.boxed ? "boxed" : undefined}>
          {block.rows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}:</dt> <dd>{row.href ? <DocLink href={row.href}>{row.value}</DocLink> : row.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "notice":
      return <p className="boxed"><strong>{block.label}: </strong>{block.text}</p>;
  }
}

export default function LegalPage({ document }: { document: LegalDocument }) {
  const [lead, highlight] = document.title;
  return (
    <section data-shape="network" data-x="0.5" data-alpha="0.06">
      <div className="doc">
        <Heading as="h1" eyebrow={document.badge}>{lead} <em>{highlight}</em></Heading>
        <p className="lead reveal">{document.description}</p>
        <article className="panel legal">
          <p className="note">
            Effective Date: {legalEntity.effectiveDate} · Last Updated: {legalEntity.lastUpdated} · Website:{" "}
            <DocLink href={legalEntity.website}>{legalEntity.website}</DocLink> · Jurisdiction: {legalEntity.location}
          </p>
          {document.sections.map((section, i) => (
            <section key={section.heading}>
              <h2>{i + 1}. {section.heading}</h2>
              {section.blocks.map((block, j) => <Block key={j} block={block} />)}
            </section>
          ))}
        </article>
      </div>
    </section>
  );
}
