"use client";

import Link from "next/link";
import { Bug, Map } from "lucide-react";
import { Github } from "@/components/icons/Github";

export function OpenSource() {
  return (
    <section className="py-24 bg-card/50 relative border-t border-b border-card">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6">
          Open Source Infrastructure Intelligence
        </h2>
        <p className="text-xl md:text-2xl text-foreground/70 mb-12 max-w-3xl mx-auto">
          InfraMind is built in the open. We believe infrastructure tooling should be transparent, extensible, and community-driven.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="https://github.com/Keninjavelas/InfraMind"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-foreground hover:bg-foreground/90 text-background rounded-xl text-lg font-bold transition-colors"
          >
            <Github className="w-6 h-6" />
            GitHub Repository
          </Link>
          <Link
            href="https://github.com/Keninjavelas/InfraMind/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-card hover:bg-card/80 border border-white/10 text-foreground rounded-xl text-lg font-bold transition-colors"
          >
            <Bug className="w-6 h-6" />
            Report Issues
          </Link>
          <Link
            href="#roadmap"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-card hover:bg-card/80 border border-white/10 text-foreground rounded-xl text-lg font-bold transition-colors"
          >
            <Map className="w-6 h-6" />
            View Roadmap
          </Link>
        </div>
      </div>
    </section>
  );
}
