"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import homeWordmark from "../home-preview/assets/home-wordmark.webp";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/about#mission", label: "Our community" },
  { href: "/fundraising-program", label: "Partner with us" },
  { href: "/about", label: "About us" },
];

// Fixed top bar shared by the preview pages; the pages clear it via --header-offset
export default function PreviewHeader() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const [bagCount, setBagCount] = useState(0);

  useEffect(() => {
    const readBagCount = () => {
      try {
        const bag = JSON.parse(window.localStorage.getItem("two-gooders-demo-bag") || "[]");
        setBagCount(bag.reduce((count, item) => count + item.quantity, 0));
      } catch {
        setBagCount(0);
      }
    };

    readBagCount();
    window.addEventListener("storage", readBagCount);
    window.addEventListener("demo-cart-updated", readBagCount);
    return () => {
      window.removeEventListener("storage", readBagCount);
      window.removeEventListener("demo-cart-updated", readBagCount);
    };
  }, []);

  return (
    <header className="pv-header">
      <div className="pv-headerInner">
        <Link href="/" className="pv-brand" onClick={() => setOpen(false)}>
          <Image
            src={homeWordmark}
            alt="Two Gooders — the gift shop for do-gooders"
            className="pv-brandMark"
            sizes="150px"
          />
        </Link>

        <button
          type="button"
          className="pv-menuButton"
          aria-expanded={open}
          aria-controls="pv-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="pv-nav" className={`pv-nav${open ? " pv-navOpen" : ""}`} aria-label="Main">
          {links.map(({ href, label }) => {
            const active = href === "/shop"
              ? pathname.startsWith("/shop")
              : !href.startsWith("http") && pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`pv-link${active ? " pv-linkActive" : ""}`}
                aria-current={active ? "page" : undefined}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <Link
          className="pv-cartLink"
          href="/shop/bag"
          aria-label="Open your demo bag"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 8h14l1 13H4L5 8Z" />
            <path d="M9 8a3 3 0 0 1 6 0" />
          </svg>
          <span className="pv-cartLabel">Bag</span>
          {bagCount > 0 ? <span className="pv-cartCount" aria-label={`${bagCount} items`}>{bagCount}</span> : null}
        </Link>
        <Link className="pv-shopButton" href="/shop">
          Shop
        </Link>
      </div>
    </header>
  );
}
