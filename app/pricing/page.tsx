import type { Metadata } from "next";
import Link from "next/link";
import { Cards, Heading } from "@/components/ui";
import { pricingAssurances, pricingPlans } from "@/lib/content/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple monthly plans for growing brands — Starter, Growth and Enterprise. 14-day free trial, no credit card required.",
};

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export default function PricingPage() {
  return (
    <section data-shape="bulb" data-x="0.5" data-alpha="0.14">
      <div className="full">
        <Heading as="h1" eyebrow="Pricing">Simple plans that <em>grow with you</em></Heading>
        <ul className="cards">
          {pricingPlans.map((plan) => (
            <li key={plan.id} className={`panel card plan-card reveal${plan.featured ? " featured" : ""}`}>
              <h3>{plan.name}</h3>
              <p>{plan.tagline}</p>
              <p className="price">
                {plan.price === undefined ? <b>Custom</b> : <><b>{inr.format(plan.price)}</b> /month</>}
              </p>
              <ul className="ticks">{plan.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <Link className={`btn${plan.featured ? " primary" : ""}`} href={plan.cta.href}>{plan.cta.label}</Link>
            </li>
          ))}
        </ul>
        <div className="after">
          <Cards items={pricingAssurances} />
        </div>
      </div>
    </section>
  );
}
