"use client";

import { motion } from "framer-motion";
import { Box, Lock, Cpu, Database, Network } from "lucide-react";

const stats = [
  { name: "Terraform", icon: Box, color: "text-purple-400", bg: "bg-purple-400/10" },
  { name: "Kubernetes", icon: Network, color: "text-blue-400", bg: "bg-blue-400/10" },
  { name: "Docker", icon: Database, color: "text-blue-500", bg: "bg-blue-500/10" },
  { name: "Local First", icon: Lock, color: "text-green-400", bg: "bg-green-400/10" },
  { name: "Multi-Provider AI", icon: Cpu, color: "text-orange-400", bg: "bg-orange-400/10" },
];

export function Stats() {
  return (
    <section className="pb-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 md:gap-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.name}
                whileHover={{ y: -5 }}
                className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-card border border-white/5 shadow-xl backdrop-blur-sm"
              >
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <span className="font-semibold text-foreground/90">{stat.name}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
