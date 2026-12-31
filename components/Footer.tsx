import Link from "next/link";
import { footerNav, siteConfig } from "@/lib/site-config";
import { SocialIcon } from "./brand/social-icon";
import Logo from "./Logo";

export default function Footer() {
  const { contact } = siteConfig;
  return (
    <footer>
      <div className="columns">
        <div>
          <Logo />
          <p>{siteConfig.footerBlurb}</p>
          <ul className="socials">
            {siteConfig.socials.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={`IRVAA on ${s.label}`}>
                    <SocialIcon name={s.icon} />
                  </a>
                ) : (
                  <span title={`${s.label} — coming soon`}><SocialIcon name={s.icon} /></span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Quick links">
          <h3>Quick Links</h3>
          {footerNav.quickLinks.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Legal and FAQ">
          <h3>Legal &amp; FAQ</h3>
          {footerNav.legal.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
        </nav>
        <div>
          <h3>Contact Information</h3>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
          <p>{contact.address}</p>
          <Link href="/contact">Connect with specialists →</Link>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
    </footer>
  );
}
