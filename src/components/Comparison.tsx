"use client";

import { motion } from "framer-motion";
import { Check, X, Bot, Network } from "lucide-react";

export function Comparison() {
  return (
    <section className="py-24 bg-card/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6">
            Not Another AI Chatbot
          </h2>
          <p className="text-xl md:text-2xl text-foreground/70">
            InfraMind builds a semantic graph of your infrastructure to provide deterministic insights, not just keyword guesses.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 relative">
            {/* VS Line */}
            <div className="hidden md:flex absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent items-center justify-center">
              <div className="bg-background border border-card rounded-full px-3 py-1 text-xs font-bold text-foreground/50 z-10">
                VS
              </div>
            </div>

            {/* Generic AI Assistant */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-8 rounded-3xl bg-background border border-card"
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-card rounded-xl">
                  <Bot className="w-8 h-8 text-foreground/50" />
                </div>
                <h3 className="text-2xl font-bold text-foreground/70">Generic AI Assistant</h3>
              </div>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-3 text-lg text-foreground/60">
                  <X className="w-6 h-6 text-red-400/70 shrink-0 mt-0.5" />
                  <span>Keyword-based file search</span>
                </li>
                <li className="flex items-start gap-3 text-lg text-foreground/60">
                  <X className="w-6 h-6 text-red-400/70 shrink-0 mt-0.5" />
                  <span>Limited infrastructure context</span>
                </li>
                <li className="flex items-start gap-3 text-lg text-foreground/60">
                  <X className="w-6 h-6 text-red-400/70 shrink-0 mt-0.5" />
                  <span>Generic copy-paste answers</span>
                </li>
                <li className="flex items-start gap-3 text-lg text-foreground/60">
                  <X className="w-6 h-6 text-red-400/70 shrink-0 mt-0.5" />
                  <span>Blind to cross-file dependencies</span>
                </li>
                <li className="flex items-start gap-3 text-lg text-foreground/60">
                  <X className="w-6 h-6 text-red-400/70 shrink-0 mt-0.5" />
                  <span>Requires uploading files to cloud</span>
                </li>
              </ul>
            </motion.div>

            {/* InfraMind */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-8 rounded-3xl bg-primary/5 border border-primary/20 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-32 bg-primary/10 blur-[80px] rounded-full" />
              
              <div className="flex items-center gap-4 mb-10 relative z-10">
                <div className="p-3 bg-primary/20 rounded-xl">
                  <Network className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">InfraMind</h3>
              </div>
              
              <ul className="space-y-6 relative z-10">
                <li className="flex items-start gap-3 text-lg text-foreground">
                  <div className="bg-primary/20 p-1.5 rounded-full shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-semibold">Infrastructure semantic graph</span>
                </li>
                <li className="flex items-start gap-3 text-lg text-foreground">
                  <div className="bg-primary/20 p-1.5 rounded-full shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-semibold">Cross-file dependency mapping</span>
                </li>
                <li className="flex items-start gap-3 text-lg text-foreground">
                  <div className="bg-primary/20 p-1.5 rounded-full shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-semibold">Deterministic security analysis</span>
                </li>
                <li className="flex items-start gap-3 text-lg text-foreground">
                  <div className="bg-primary/20 p-1.5 rounded-full shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-semibold">Architecture reasoning</span>
                </li>
                <li className="flex items-start gap-3 text-lg text-foreground">
                  <div className="bg-primary/20 p-1.5 rounded-full shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-semibold">Local-first parsing by design</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
