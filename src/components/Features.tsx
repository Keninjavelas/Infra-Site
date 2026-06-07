"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Network, Link2, Sparkles, CircleDollarSign, BrainCircuit } from "lucide-react";

const features = [
  {
    title: "Security Analysis",
    description: "Detect risky IAM permissions, public exposure, privileged containers, root users, wildcard policies, and insecure infrastructure patterns.",
    icon: ShieldAlert,
    color: "text-red-400",
    bg: "bg-red-400/10",
  },
  {
    title: "Architecture Visualization",
    description: "Generate infrastructure topology automatically from Terraform, Kubernetes, and Docker.",
    icon: Network,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "Dependency Intelligence",
    description: "Understand relationships between services, databases, networks, clusters, and workloads.",
    icon: Link2,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    title: "AI Explanations",
    description: "Explain infrastructure, security findings, and architecture decisions using modern AI.",
    icon: Sparkles,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    title: "Cost Insights",
    description: "Receive AI-assisted infrastructure cost recommendations.",
    icon: CircleDollarSign,
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    title: "Infrastructure Cognition",
    description: "Build semantic understanding of infrastructure instead of relying on keyword matching.",
    icon: BrainCircuit,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-card/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6">
            Intelligence at every layer
          </h2>
          <p className="text-xl md:text-2xl text-foreground/70">
            A deterministic infrastructure cognition engine that parses your codebase locally to provide deep insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-10 rounded-3xl bg-card border border-white/5 hover:border-primary/50 transition-colors"
              >
                <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
