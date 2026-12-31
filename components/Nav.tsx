"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { authLinks, mainNav } from "@/lib/site-config";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname().replace(/(.)\/$/, "$1");

  return (
    <header className="nav">
      <Link href="/" aria-label="IRVAA home" onClick={() => setOpen(false)}>
        <Logo />
      </Link>
      <ThemeToggle />
      <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="menu" aria-label="Main" className={open ? "open" : ""} onClick={() => setOpen(false)}>
        {mainNav.map((link) => (
          <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
            {link.label}
          </Link>
        ))}
        <a className="btn small" href={authLinks.signIn}>Login</a>
        <a className="btn primary small" href={authLinks.signUp}>Register</a>
      </nav>
    </header>
  );
}
