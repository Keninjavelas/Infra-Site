import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Github } from "@/components/icons/Github";
import { GITHUB_URL, MARKETPLACE_URL, OPEN_VSX_URL } from "@/lib/links";

export function Footer() {
  return (
    <footer className="border-t border-card bg-background mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="relative w-12 h-12 group-hover:scale-105 transition-transform">
                <Image 
                  src="/brand-mark.png"
                  alt=""
                  fill 
                  className="object-contain"
                />
              </div>
              <span className="font-bold text-3xl tracking-tight text-foreground">
                InfraMind
              </span>
            </Link>
            <p className="text-foreground/60 text-base max-w-sm">
              AI-Native Infrastructure Intelligence for Terraform, Kubernetes, and Docker. 
              Understand infrastructure locally and securely.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg text-foreground mb-4">Product</h3>
            <ul className="space-y-4">
              <li>
                <Link href="#features" className="text-base text-foreground/60 hover:text-primary transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#providers" className="text-base text-foreground/60 hover:text-primary transition-colors">
                  Providers
                </Link>
              </li>
              <li>
                <Link href="#roadmap" className="text-base text-foreground/60 hover:text-primary transition-colors">
                  Roadmap
                </Link>
              </li>
              <li>
                <Link href="#privacy" className="text-base text-foreground/60 hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg text-foreground mb-4">Connect</h3>
            <ul className="space-y-4">
              <li>
                <Link 
                  href={GITHUB_URL}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-base text-foreground/60 hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </Link>
              </li>
              <li>
                <Link 
                  href={MARKETPLACE_URL}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-base text-foreground/60 hover:text-primary transition-colors flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  VS Code Marketplace
                </Link>
              </li>
              <li>
                <Link href={OPEN_VSX_URL} target="_blank" rel="noopener noreferrer" className="text-base text-foreground/70 hover:text-primary transition-colors flex items-center gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Open VSX Registry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-card mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-base text-foreground/60">
            © {new Date().getFullYear()} Aryan Kapoor (Keninjavelas). All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm px-3 py-1 bg-card rounded text-foreground/60">
              Open Source
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
