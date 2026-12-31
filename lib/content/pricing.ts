import { Clock, Lock, ShieldCheck, Zap, type LucideIcon } from "lucide-react";

export type PricingPlan = {
  id: string;
  name: string;
  tagline: string;
  /** Monthly price in rupees; omit for custom (quote-based) plans. */
  price?: number;
  features: string[];
  cta: { label: string; href: string };
  /** The highlighted, most popular plan. */
  featured?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For new online sellers",
    price: 4999,
    features: ["Up to 2,000 orders", "5 channels", "Email support"],
    cta: { label: "Get started", href: "/contact" },
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Most popular for scaling brands",
    price: 14999,
    features: ["Up to 20,000 orders", "Unlimited channels", "Multi-warehouse", "Priority support"],
    cta: { label: "Book free demo", href: "/contact" },
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For large retail networks",
    features: ["Unlimited orders", "Dedicated manager", "Custom integrations"],
    cta: { label: "Talk to sales", href: "/contact" },
  },
];

export const pricingAssurances: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: ShieldCheck, title: "14-Day Free Trial", description: "No credit card required" },
  { icon: Clock, title: "Cancel Anytime", description: "No lock-ins or contracts" },
  { icon: Lock, title: "256-Bit SSL Security", description: "SOC-2 compliant infrastructure" },
  { icon: Zap, title: "15-Minute Setup", description: "Connect APIs seamlessly" },
];
