"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Network, Menu, X, Download } from "lucide-react";
import { Github } from "@/components/icons/Github";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Providers", href: "#providers" },
    { name: "Roadmap", href: "#roadmap" },
    { name: "Privacy", href: "#privacy" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-card"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[90rem] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-24 md:h-28">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative w-16 h-16 md:w-20 md:h-20 group-hover:scale-105 transition-transform">
                <Image 
                  src="/logo.png" 
                  alt="InfraMind Logo" 
                  fill 
                  className="object-contain"
                />
              </div>
              <span className="font-extrabold text-4xl md:text-5xl tracking-tight text-foreground">
                InfraMind
              </span>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xl font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="https://github.com/Keninjavelas/InfraMind"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl font-medium flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors"
            >
              <Github className="w-5 h-5" />
              GitHub
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            <Link
              href="https://marketplace.visualstudio.com/items?itemName=aryankapoor-keninjavelas.inframind" // Replace with actual marketplace link
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-xl text-xl font-bold transition-colors flex items-center gap-3 shadow-lg shadow-primary/20"
            >
              <Download className="w-6 h-6" />
              Install Extension
            </Link>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-foreground p-3 hover:bg-card rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-8 h-8" />
              ) : (
                <Menu className="w-8 h-8" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="lg:hidden bg-background border-b border-card"
        >
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded-md text-lg font-medium text-foreground hover:bg-card hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="https://github.com/Keninjavelas/InfraMind"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-2 rounded-md text-lg font-medium text-foreground hover:bg-card hover:text-primary transition-colors flex items-center gap-2"
            >
              <Github className="w-5 h-5" />
              GitHub
            </Link>
            <Link
              href="https://marketplace.visualstudio.com/items?itemName=aryankapoor-keninjavelas.inframind"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full flex justify-center items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium"
            >
              <Download className="w-5 h-5" />
              Install Extension
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
