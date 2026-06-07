"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { Github } from "@/components/icons/Github";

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
          Install InfraMind directly from the Visual Studio Marketplace and get intelligent infrastructure insights locally.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="https://marketplace.visualstudio.com/items?itemName=aryankapoor-keninjavelas.inframind"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-12 py-5 bg-primary hover:bg-primary/90 text-white rounded-2xl text-xl font-bold transition-all shadow-[0_0_20px_rgba(96,165,250,0.3)] hover:shadow-[0_0_30px_rgba(96,165,250,0.5)]"
          >
            <Download className="w-6 h-6" />
            Install Extension
          </Link>
          <Link
            href="https://github.com/Keninjavelas/InfraMind"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-12 py-5 bg-card/50 hover:bg-card/80 border border-white/10 text-foreground rounded-2xl text-xl font-bold backdrop-blur-sm transition-colors"
          >
            <Github className="w-6 h-6" />
            View Source
          </Link>
        </div>
      </div>
    </section>
  );
}
