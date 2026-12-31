import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export type ContactChannel = { icon: LucideIcon; label: string; value: string; href?: string };

const { contact } = siteConfig;

export const contactPage = {
  hero: {
    badge: "Get In Touch",
    description:
      "Have questions about multi-channel fulfillment, enterprise integrations, or custom warehouse routing? Our commerce operations specialists are ready to assist.",
  },
  form: {
    title: "Send us a Message",
    description: "Fill out the form below and our operations engineering team will get back to you within 24 hours.",
    subjects: ["Product demo", "Pricing & plans", "Integrations", "Warehouse & WMS", "Partnerships", "Support"],
  },
  channels: [
    { icon: Mail, label: "Business Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: "Phone Support", value: contact.phone, href: `tel:${contact.phoneHref}` },
    { icon: MapPin, label: "Global Headquarters", value: contact.address },
    { icon: Clock, label: "Consultation Hours", value: "Monday – Friday: 9:00 AM – 7:00 PM IST" },
  ] satisfies ContactChannel[],
};
