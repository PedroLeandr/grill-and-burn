"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Sobre", href: "#sobre" },
  { label: "Localização", href: "#localizacao" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-deep/95 backdrop-blur-md border-b border-edge"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/logo.png"
            alt="Grill and Bun"
            width={44}
            height={44}
            className="group-hover:scale-110 transition-transform duration-300"
          />
          <span className="font-heading font-bold text-xl text-snow tracking-wider">
            GRILL <span className="text-brand">&</span> BUN
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-ash text-[11px] font-semibold tracking-[0.18em] hover:text-snow transition-colors duration-200"
            >
              {label.toUpperCase()}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#menu"
          className="hidden md:inline-flex items-center bg-flame text-snow text-[11px] font-heading font-semibold tracking-[0.22em] px-6 py-3 hover:brightness-110 transition-all duration-200"
        >
          ENCOMENDAR
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col justify-center gap-[5px] p-2 text-snow"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          <span
            className={`block w-6 h-[2px] bg-current origin-center transition-all duration-300 ${
              open ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-current transition-all duration-300 ${
              open ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-current origin-center transition-all duration-300 ${
              open ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-80 border-t border-edge" : "max-h-0"
        } bg-deep/98 backdrop-blur-md`}
      >
        <nav className="flex flex-col px-6 py-6 gap-5">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="text-ash text-sm font-semibold tracking-[0.18em] hover:text-snow py-1 transition-colors"
            >
              {label.toUpperCase()}
            </a>
          ))}
          <a
            href="#menu"
            onClick={() => setOpen(false)}
            className="bg-flame text-snow text-[11px] font-heading font-semibold tracking-[0.22em] text-center py-4 mt-2"
          >
            ENCOMENDAR
          </a>
        </nav>
      </div>
    </header>
  );
}
