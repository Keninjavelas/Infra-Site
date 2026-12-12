"use client";

import Link from "next/link";
import { Download, Package } from "lucide-react";
import { Github } from "@/components/icons/Github";
import { GITHUB_URL, MARKETPLACE_URL, OPEN_VSX_URL } from "@/lib/links";

export function InstallCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-8">
          Start Understanding Your Infrastructure
        </h2>
        <p className="text-2xl md:text-3xl text-foreground/80 mb-12 max-w-3xl mx-auto">
          Install InfraMind from the VS Code Marketplace or Open VSX Registry and get intelligent infrastructure insights locally.
        </p>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3">
          <Link
            href={MARKETPLACE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-button hero-button-primary"
          >
            <Download className="w-5 h-5" />
            Install from VS Code Marketplace
          </Link>
          <Link href={OPEN_VSX_URL} target="_blank" rel="noopener noreferrer" className="hero-button hero-button-secondary">
            <Package className="w-5 h-5" />
            Install from Open VSX
          </Link>
          <Link
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-button hero-button-tertiary"
          >
            <Github className="w-5 h-5" />
            View Source
          </Link>
        </div>
      </div>
    </section>
  );
}
