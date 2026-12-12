"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Github } from "@/components/icons/Github";
import { OPEN_VSX_URL } from "@/lib/links";

export function Creator() {
  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-8">
          Built By
        </h2>
        
        <div className="inline-flex flex-col items-center p-8 rounded-3xl bg-card border border-white/5 hover:border-primary/20 transition-colors">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-secondary p-1 mb-4">
            <div className="w-full h-full rounded-full bg-card overflow-hidden flex items-center justify-center text-2xl font-bold text-foreground">
              AK
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-foreground mb-1">
            Aryan Kapoor
          </h3>
          <p className="text-foreground/50 text-sm mb-6">
            @Keninjavelas
          </p>

          <div className="flex flex-wrap justify-center items-center gap-3">
            <Link
              href="https://github.com/Keninjavelas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub Profile
            </Link>
            <div className="w-1 h-1 rounded-full bg-white/10" />
            <Link
              href="https://marketplace.visualstudio.com/publishers/Keninjavelas" // Update if different
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              VS Code Publisher
            </Link>
            <div className="w-1 h-1 rounded-full bg-white/10" />
            <Link href={OPEN_VSX_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-foreground/70 hover:text-primary transition-colors">
              <ExternalLink className="w-4 h-4" />
              Open VSX Listing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
