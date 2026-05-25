"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const servicesList = [
  { name: "Personal Branding", href: "/service/personal-branding" },
  { name: "Website Development", href: "/service/website" },
  { name: "Performance Marketing (PPC)", href: "/service/ppc" },
  { name: "Influencer Marketing", href: "/service/influencer" },
  { name: "SEO Services", href: "/service/seo" },
  { name: "Social Media Marketing", href: "/service/social-media" },
  { name: "Branding & Design", href: "/service/branding" },
  { name: "WhatsApp & Content Marketing", href: "/service/content" },
  { name: "Google Business Profile & Content Marketing", href: "/service/content" },
];

const NavLink = ({ name, href, hasDot, onClick }: { name: string; href: string; hasDot?: boolean; onClick?: () => void }) => (
  <Link
    href={href}
    onClick={onClick}
    className="flex items-center gap-1.5 text-[15px] font-bold text-black hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors"
  >
    {name}
    {hasDot && <span className="w-1.5 h-1.5 bg-black dark:bg-white rounded-full mt-0.5 animate-pulse" />}
  </Link>
);

const MobileNavLink = ({ name, href, hasDot, onClick }: { name: string; href: string; hasDot?: boolean; onClick?: () => void }) => (
  <Link
    href={href}
    onClick={onClick}
    className="flex items-center justify-between py-3 text-lg font-bold text-black hover:text-zinc-600 transition-colors border-b border-zinc-100"
  >
    <span>{name}</span>
    {hasDot && <span className="w-2 h-2 bg-black rounded-full animate-pulse" />}
  </Link>
);

const MobileServicesMenu = ({ servicesList, onClick }: { servicesList: { name: string; href: string }[]; onClick?: () => void }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-zinc-100">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-3 text-lg font-bold text-black hover:text-zinc-600 transition-colors"
      >
        <span className="flex items-center gap-2">
          Services
          <span className="w-2 h-2 bg-black rounded-full animate-pulse" />
        </span>
        <svg
          className={`w-5 h-5 text-zinc-500 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="pb-2 pl-4 space-y-1">
          {servicesList.map((s) => (
            <Link
              key={s.name}
              href={s.href}
              onClick={onClick}
              className="block py-2 text-sm font-medium text-zinc-600 hover:text-black transition-colors"
            >
              {s.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default function Header() {
  const [darkMode, setDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("darkMode");
    if (stored !== null) setDarkMode(stored === "true");
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  const toggleDark = () => setDarkMode(!darkMode);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
        <div className="bg-white backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-full px-3 md:px-6 py-2 flex items-center justify-between shadow-sm">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <span className="text-sm md:text-2xl font-black tracking-tighter text-black">Media FleetBlue</span>
          </Link>

          {/* Right Actions */}
          <div className="flex items-center gap-3 md:gap-7">
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8 text-black">
              <NavLink name="PR" href="/pr" />

              {/* Services Dropdown */}
              <div className="relative group">
                <Link
                  href="/services"
                  className="flex items-center gap-1.5 text-[15px] font-bold text-black hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors"
                >
                  Services
                  <span className="w-1.5 h-1.5 bg-black dark:bg-white rounded-full mt-0.5 animate-pulse" />
                  <svg className="w-3 h-3 text-zinc-500 group-hover:text-black transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl shadow-xl p-2 w-72">
                    {servicesList.map((s) => (
                      <Link
                        key={s.name}
                        href={s.href}
                        className="block px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-black dark:hover:text-white rounded-xl transition-colors"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <NavLink name="Consultancy" href="/consultancy" />
              <NavLink name="Blog" href="/blog" />
              <NavLink name="FAQ" href="/faq" />
              <NavLink name="Contact" href="/contact" />
            </nav>

            {/* Dark Mode Toggle - Hidden on smallest screens */}
            <button
              onClick={toggleDark}
              className="hidden sm:flex p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              aria-label="Toggle dark mode"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-black"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            </button>

            {/* CTA Button */}
            <Link
              href="/courses"
              className="bg-black text-white px-2 md:px-8 py-2.5 rounded-full text-[10px] md:text-sm font-bold hover:bg-zinc-800 transition-all active:scale-95 whitespace-nowrap"
            >
              Ai Courses
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 hover:bg-zinc-100 rounded-full transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black">
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={closeMobileMenu}
          />
          
          {/* Menu Panel */}
          <div className="absolute top-24 left-4 right-4 bg-white rounded-3xl shadow-2xl p-6 border border-zinc-200">
            <nav className="flex flex-col">
              <MobileNavLink name="PR" href="/pr" onClick={closeMobileMenu} />

              {/* Mobile Services Expandable */}
              <MobileServicesMenu servicesList={servicesList} onClick={closeMobileMenu} />

              <MobileNavLink name="Consultation" href="/consultation" onClick={closeMobileMenu} />
              <MobileNavLink name="Blog" href="/blog" onClick={closeMobileMenu} />
              <MobileNavLink name="FAQ" href="/faq" onClick={closeMobileMenu} />
              <MobileNavLink name="Contact" href="/contact" onClick={closeMobileMenu} />
            </nav>
            
            {/* Mobile CTA */}
            <div className="mt-6 pt-4 border-t border-zinc-100">
              <Link
                href="/courses"
                onClick={closeMobileMenu}
                className="block w-full bg-black text-white text-center px-6 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all"
              >
                Ai Courses
              </Link>
            </div>

            {/* Mobile Dark Mode Toggle */}
            <button
              onClick={toggleDark}
              className="mt-4 flex items-center justify-center gap-2 w-full py-3 text-zinc-600 font-medium"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
