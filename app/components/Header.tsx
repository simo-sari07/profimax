"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Produit",      hasDropdown: false },
  { label: "Docs",         hasDropdown: false },
  { label: "Blog",         hasDropdown: false },
  { label: "Communauté",   hasDropdown: false },
  { label: "Entreprise",   hasDropdown: false },
];

export default function Header() {
  const [scrolled, setScrolled]             = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-lg backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logo-profimax.webp"
              alt="ProfiMax"
              width={160}
              height={45}
              className="h-5 w-auto"
              
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => (
              <button
                key={item.label}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                  scrolled ? "text-gray-700 hover:text-[#0d1b4b] hover:bg-gray-50" : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.label}
                {item.hasDropdown && (
                  <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>
            ))}
          </div>

          {/* Right CTAs */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Language button */}
            <button 
              className={`w-9 h-9 flex items-center justify-center rounded-md transition-colors ${
                scrolled ? "text-gray-600 hover:text-[#0d1b4b] hover:bg-gray-50" : "text-gray-300 hover:text-white hover:bg-white/10"
              }`} 
              aria-label="Langue"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth={1.8} />
                <path strokeLinecap="round" strokeWidth={1.8} d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
              </svg>
            </button>
            <Link 
              href="#" 
              className={`text-sm font-medium transition-colors px-3 py-2 ${
                scrolled ? "text-gray-700 hover:text-[#0d1b4b]" : "text-gray-300 hover:text-white"
              }`}
            >
              Se connecter
            </Link>
            <Link
              href="#pricing"
              className="px-4 py-2 text-sm font-bold text-white rounded-md transition-all hover:opacity-90 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #4f52e8, #7c3aed)" }}
            >
              S'inscrire
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className={`lg:hidden p-2 transition-colors ${
              scrolled ? "text-gray-700 hover:text-[#0d1b4b]" : "text-gray-300 hover:text-white"
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className={`lg:hidden border-t overflow-hidden ${
          scrolled ? "bg-white border-gray-100 shadow-xl" : "bg-[#0d1b4b]/98 border-white/10"
        }`}>
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-md transition-colors flex items-center justify-between ${
                  scrolled ? "text-gray-700 hover:text-[#0d1b4b] hover:bg-gray-50" : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.label}
                {item.hasDropdown && (
                  <svg className="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </button>
            ))}
            <div className={`pt-3 flex flex-col gap-2 border-t ${
              scrolled ? "border-gray-100" : "border-white/10"
            }`}>
              <Link
                href="#"
                className={`text-center px-4 py-2 text-sm transition-colors ${
                  scrolled ? "text-gray-700 hover:text-[#0d1b4b]" : "text-gray-300 hover:text-white"
                }`}
              >
                Se connecter
              </Link>
              <Link
                href="#pricing"
                className="text-center px-4 py-2.5 text-sm font-bold text-white rounded-md shadow-md"
                style={{ background: "linear-gradient(135deg, #4f52e8, #7c3aed)" }}
              >
                S'inscrire
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}