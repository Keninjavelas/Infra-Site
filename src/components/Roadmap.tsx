"use client";

import { motion } from "framer-motion";
import { CheckCircle2, CircleDashed } from "lucide-react";

const completed = [
  "Terraform Support",
  "Kubernetes Support",
  "Docker Support",
  "VS Code Marketplace & Open VSX Launch",
  "Multi-Provider AI"
];

const planned = [
  "AWS Diagram Generation",
  "Azure Diagram Generation",
  "GCP Diagram Generation",
  "CI/CD Analysis",
  "Policy-as-Code Analysis",
  "Multi-Repository Analysis"
];

export function Roadmap() {
  return (
    <section id="roadmap" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6">
            Roadmap
          </h2>
          <p className="text-xl md:text-2xl text-foreground/70">
            We are continuously evolving to support more infrastructure tools and advanced reasoning capabilities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Completed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card/30 border border-white/5 rounded-3xl p-10"
          >
            <div className="flex items-center gap-3 mb-10">
              <span className="px-4 py-1.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-base font-bold">
                Completed
              </span>
            </div>
            
            <ul className="space-y-6">
              {completed.map((item) => (
                <li key={item} className="flex items-center gap-4 text-lg font-medium text-foreground/90">
                  <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Planned */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card/30 border border-white/5 rounded-3xl p-10"
          >
            <div className="flex items-center gap-3 mb-10">
              <span className="px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-base font-bold">
                Planned
              </span>
            </div>
            
            <ul className="space-y-6">
              {planned.map((item) => (
                <li key={item} className="flex items-center gap-4 text-lg font-medium text-foreground/70">
                  <CircleDashed className="w-6 h-6 text-primary/50 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
