import type { SocialIconName } from "@/components/brand/social-icon";
export const siteConfig = {
  name: "IRVAA",
  description:
    "IRVAA unifies order management, inventory and warehouse operations across marketplaces, stores and your own website — so you ship faster and sell without overselling.",
  footerBlurb:
    "Redefining e-commerce with next-generation AI. From automation to optimization, IRVAA empowers businesses to scale smarter, operate faster, and lead with intelligence.",
  contact: {
    email: "irvaa.info@gmail.com",
    phone: "+91 8866106012",
    phoneHref: "+918866106012",
    address: "1st Floor, D-101, Avadh Residency, Abrama Valak Bridge, Eklara Circle, Laskana, Surat - 395013",
  },
  /** Social profiles. Leave `href` empty until the profile exists; the icon then renders without a link. */
  socials: [
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/irvaa-e-commerce-ai" },
    { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/irvaa_ai/" },
    { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/profile.php?id=61597032352925" },
    { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/channel/UCqcuNLHo9jQAqKJtsGKUiIQ" },
  ] as ReadonlyArray<{ label: string; icon: SocialIconName; href: string }>,
} as const;

export type NavLink = { label: string; href: string };

/** Sign-in and registration live in the seller app. */
export const authLinks = {
  signIn: "https://seller.irvaa.in/sign-in",
  signUp: "https://seller.irvaa.in/sign-up",
} as const;

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Service", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Pricing", href: "/pricing" },
];

export const footerNav = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Service", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact Us", href: "/contact" },
    { label: "Login", href: authLinks.signIn },
    { label: "Register", href: authLinks.signUp },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy", icon: "shield" },
    { label: "Terms & Conditions", href: "/terms", icon: "file" },
    { label: "FAQ", href: "/faq", icon: "help" },
  ],
} as const;

/** Primary call to action across the site. */
export const primaryCta = { label: "Book free demo", href: "/contact" };
