"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/ateliers", label: "Ateliers" },
  { href: "/galerie", label: "Galerie" },
  { href: "/formules", label: "Formules" },
  { href: "/agenda", label: "Agenda" },
  { href: "/notre-histoire", label: "Notre Histoire" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? "bg-[#FBF8F4] shadow-md" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-gradient-to-br from-[#722F37] to-[#5A252C] flex items-center justify-center shadow-lg">
              <span className="text-white font-display text-xl lg:text-2xl font-semibold">A</span>
            </div>
            <div className="hidden sm:block">
              <span className={`font-display text-xl lg:text-2xl font-semibold transition-colors group-hover:text-[#722F37] ${
                scrolled ? "text-[#2D2D2D]" : "text-white"
              }`}>Art District</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href}
                className={`font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#C9A227] hover:after:w-full after:transition-all ${
                  scrolled ? "text-[#4A4A4A] hover:text-[#722F37]" : "text-white/90 hover:text-white"
                }`}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/membre" className={`font-medium transition-colors ${
              scrolled ? "text-[#722F37] hover:text-[#5A252C]" : "text-white/90 hover:text-white"
            }`}>Mon Espace</Link>
            <Link href="/formules" className="btn-primary px-6 py-3 rounded-lg font-semibold text-sm">
              Rejoindre
            </Link>
          </div>

          {/* Mobile menu btn */}
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2">
            <svg className={`w-6 h-6 ${scrolled ? "text-[#2D2D2D]" : "text-white"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[#FBF8F4] border-t border-[#F5F0E8]">
          <div className="px-6 py-4 space-y-4">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="block text-[#4A4A4A] hover:text-[#722F37] font-medium py-2">{l.label}</Link>
            ))}
            <div className="pt-4 border-t border-[#F5F0E8] flex flex-col gap-3">
              <Link href="/membre" className="text-[#722F37] font-medium text-center py-2">Mon Espace</Link>
              <Link href="/formules" className="btn-primary px-6 py-3 rounded-lg font-semibold text-center text-sm">
                Rejoindre
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
