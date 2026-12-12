import Link from "next/link";
import { Download, Package } from "lucide-react";
import { Github } from "@/components/icons/Github";
import { ProductPreview } from "@/components/ProductPreview";
import { GITHUB_URL, MARKETPLACE_URL, OPEN_VSX_URL } from "@/lib/links";

export function Hero() {
  return (
    <section className="hero-section relative pt-20 pb-20 md:pt-28 md:pb-28 overflow-hidden">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-spotlight" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-400/[0.08] border border-sky-300/20 text-sm sm:text-base font-medium text-sky-200 mb-9">
            <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8] shrink-0" aria-hidden="true" />
            Available on VS Code Marketplace &amp; Open VSX
          </div>

          <h1 className="hero-heading text-6xl md:text-8xl lg:text-[7rem] font-extrabold text-foreground mb-7">
            Infra<span className="hero-heading-gradient">Mind</span>
          </h1>

          <p className="text-2xl md:text-4xl font-medium text-foreground/90 mb-7 leading-tight text-balance">
            AI-Native Infrastructure Intelligence for Terraform, Kubernetes, and Docker.
          </p>

          <p className="hero-subtitle text-lg md:text-xl text-slate-300 mb-10 mx-auto leading-relaxed">
            Understand infrastructure in seconds. Detect security risks, visualize architecture,
            analyze dependencies, and reason over Terraform, Kubernetes, and Docker using
            modern AI models and local-first infrastructure cognition.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3">
            <Link href={MARKETPLACE_URL} target="_blank" rel="noopener noreferrer" className="hero-button hero-button-primary">
              <Download className="w-5 h-5 shrink-0" /> Install from VS Code Marketplace
            </Link>
            <Link href={OPEN_VSX_URL} target="_blank" rel="noopener noreferrer" className="hero-button hero-button-secondary">
              <Package className="w-5 h-5 shrink-0" /> Install from Open VSX
            </Link>
            <Link href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hero-button hero-button-tertiary">
              <Github className="w-5 h-5 shrink-0" /> View on GitHub
            </Link>
          </div>
        </div>
      </div>
      <ProductPreview />
    </section>
  );
}
