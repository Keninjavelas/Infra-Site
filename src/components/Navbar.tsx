"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Download, Menu, X } from "lucide-react";
import { Github } from "@/components/icons/Github";
import { GITHUB_URL, MARKETPLACE_URL, OPEN_VSX_URL } from "@/lib/links";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "Providers", href: "#providers" },
  { name: "Roadmap", href: "#roadmap" },
  { name: "Privacy", href: "#privacy" },
];

const installOptions = [
  { name: "VS Code Marketplace", detail: "For Visual Studio Code", href: MARKETPLACE_URL },
  { name: "Open VSX Registry", detail: "For Cursor, Windsurf, VSCodium & Theia", href: OPEN_VSX_URL },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isInstallOpen, setIsInstallOpen] = useState(false);
  const installRef = useRef<HTMLDivElement>(null);
  const installButtonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!installRef.current?.contains(event.target as Node)) setIsInstallOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsInstallOpen(false);
        setIsMobileMenuOpen(false);
        if (installRef.current?.contains(document.activeElement)) installButtonRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function onInstallKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!isInstallOpen) {
      setIsInstallOpen(true);
      requestAnimationFrame(() => optionRefs.current[event.key === "ArrowDown" ? 0 : 1]?.focus());
      return;
    }
    const current = optionRefs.current.findIndex((option) => option === document.activeElement);
    const next = event.key === "ArrowDown" ? (current + 1) % 2 : (current + 1 + 2) % 2;
    optionRefs.current[next]?.focus();
  }

  return (
    <header className="site-header">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center min-h-20 md:min-h-24 gap-5">
          <Link href="/" className="flex items-center gap-3 group shrink-0" aria-label="InfraMind home">
            <Image src="/brand-mark.png" alt="" width={58} height={58} className="w-12 h-12 md:w-14 md:h-14 object-contain group-hover:scale-105 transition-transform" priority />
            <span className="font-extrabold text-2xl md:text-3xl tracking-tight text-foreground">InfraMind</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="nav-link">{link.name}</Link>
            ))}
            <Link href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="nav-link flex items-center gap-2">
              <Github className="w-4 h-4" /> GitHub
            </Link>
          </nav>

          <div ref={installRef} className="relative hidden lg:block" onMouseEnter={() => setIsInstallOpen(true)} onMouseLeave={() => setIsInstallOpen(false)} onKeyDown={onInstallKeyDown}>
            <button ref={installButtonRef} type="button" aria-expanded={isInstallOpen} aria-controls="desktop-install-options" aria-haspopup="true" onClick={() => setIsInstallOpen(true)} className="nav-install-button">
              <Download className="w-5 h-5" /> Install Extension <ChevronDown className={`w-4 h-4 transition-transform ${isInstallOpen ? "rotate-180" : ""}`} />
            </button>
            {isInstallOpen && (
              <div id="desktop-install-options" className="install-dropdown">
                {installOptions.map((option, index) => (
                  <Link key={option.name} ref={(node) => { optionRefs.current[index] = node; }} href={option.href} target="_blank" rel="noopener noreferrer" onClick={() => setIsInstallOpen(false)} className="install-dropdown-link">
                    <span className="font-semibold text-white">{option.name}</span>
                    <span className="text-sm text-slate-300">{option.detail}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <button type="button" aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isMobileMenuOpen} aria-controls="mobile-navigation" onClick={() => setIsMobileMenuOpen((open) => !open)} className="lg:hidden text-foreground p-2 rounded-lg hover:bg-white/10 transition-colors">
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="lg:hidden border-t border-white/10 bg-[#0b1220]/95 backdrop-blur-xl px-5 py-5 space-y-1">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="mobile-nav-link">{link.name}</Link>
          ))}
          <Link href={GITHUB_URL} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="mobile-nav-link"><span className="inline-flex items-center gap-2"><Github className="w-4 h-4" /> GitHub</span></Link>
          <div className="pt-4 mt-4 border-t border-white/10">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400 px-3 mb-2">Install extension</p>
            {installOptions.map((option) => (
              <Link key={option.name} href={option.href} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="install-dropdown-link">
                <span className="font-semibold text-white">{option.name}</span>
                <span className="text-sm text-slate-300">{option.detail}</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
