"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ImageOff } from "lucide-react";

const screenshots = [
  { id: "docker-security", title: "Docker Security Analysis", file: "docker_intelligence.png" },
  { id: "terraform-remediation", title: "Terraform Threat Remediation", file: "hover_intelligence.png" },
  { id: "network-diagnostic", title: "Network Diagnostics", file: "inline_diagnostics.png" },
  { id: "k8s-workload", title: "Kubernetes Dependency Graph", file: "k8s_intelligence.png" },
  { id: "interactive-topology", title: "Interactive Topology Viewer", file: "mermaid_topology.png" },
];

function ScreenshotCard({ item }: { item: typeof screenshots[0] }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[16/10] w-full bg-card/50 rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center group">
        {!hasError ? (
          <Image
            src={`/screenshots/${item.file}`}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setHasError(true)}
            unoptimized // Useful for static exports and missing local images
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-foreground/30 gap-2 p-6 text-center">
            <ImageOff className="w-10 h-10 mb-2 opacity-50" />
            <p className="text-sm font-medium">Screenshot pending</p>
            <p className="text-xs opacity-70">Please place `{item.file}` in /public/screenshots/</p>
          </div>
        )}
      </div>
      <h3 className="text-lg font-semibold text-foreground/80 px-1">{item.title}</h3>
    </div>
  );
}

export function Screenshots() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6">
            Built for Visual Studio Code
          </h2>
          <p className="text-xl md:text-2xl text-foreground/70">
            A native experience deeply integrated into your favorite editor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {screenshots.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={index < 3 ? "lg:col-span-2" : "lg:col-span-3 md:col-span-2"}
            >
              <ScreenshotCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
