"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Start" },
  { href: "/speisekarte", label: "Speisekarte" },
  { href: "/galerie", label: "Galerie" },
  { href: "/reservierung", label: "Reservierung" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/90 backdrop-blur-sm border-b border-amber-900/30">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none">
          <span
            className="text-2xl font-bold text-amber-400 tracking-wide"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Bella Vista
          </span>
          <span
            className="text-xs text-stone-400 tracking-[0.3em] uppercase"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            Ristorante & Café
          </span>
        </Link>

        {/* Desktop Links */}
        <ul
          className="hidden md:flex items-center gap-8"
          style={{ fontFamily: "var(--font-lato)" }}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-stone-300 hover:text-amber-400 transition-colors duration-200 text-sm tracking-wide"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Reservierung CTA (Desktop) */}
        <Link
          href="/reservierung"
          className="hidden md:inline-block px-5 py-2 border border-amber-500 text-amber-400 text-sm tracking-widest uppercase hover:bg-amber-500 hover:text-stone-950 transition-all duration-300"
          style={{ fontFamily: "var(--font-lato)" }}
        >
          Tisch buchen
        </Link>

        {/* Hamburger (Mobile) */}
        <button
          className="md:hidden text-stone-300 hover:text-amber-400 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu öffnen"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-stone-900 border-t border-amber-900/30 px-6 py-4">
          <ul
            className="flex flex-col gap-4"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block text-stone-300 hover:text-amber-400 transition-colors py-1 text-sm tracking-wide"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
