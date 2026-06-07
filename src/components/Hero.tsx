"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Download, ChevronRight } from "lucide-react";
import { Github } from "@/components/icons/Github";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card border border-primary/20 text-base font-medium text-primary mb-10"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available on VS Code Marketplace
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-[7rem] font-extrabold tracking-tight text-foreground mb-8"
          >
            Infra<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Mind</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-4xl font-medium text-foreground/90 mb-8"
          >
            AI-Native Infrastructure Intelligence for Terraform, Kubernetes, and Docker.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-xl md:text-2xl text-foreground/70 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Understand infrastructure in seconds. Detect security risks, visualize architecture, 
            analyze dependencies, and reason over Terraform, Kubernetes, and Docker using 
            modern AI models and local-first infrastructure cognition.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="https://marketplace.visualstudio.com/items?itemName=aryankapoor-keninjavelas.inframind"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-primary hover:bg-primary/90 text-white rounded-xl text-xl font-bold transition-all shadow-[0_0_20px_rgba(96,165,250,0.3)] hover:shadow-[0_0_30px_rgba(96,165,250,0.5)]"
            >
              <Download className="w-6 h-6" />
              Install from VS Code Marketplace
            </Link>
            <Link
              href="https://github.com/Keninjavelas/InfraMind"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-card hover:bg-card/80 border border-card text-foreground rounded-xl text-xl font-bold transition-colors"
            >
              <Github className="w-6 h-6" />
              View on GitHub
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
