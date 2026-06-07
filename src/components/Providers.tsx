"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Lock, Key, Server } from "lucide-react";

const providers = [
  { name: "Groq", type: "Cloud" },
  { name: "OpenAI", type: "Cloud" },
  { name: "Anthropic", type: "Cloud" },
  { name: "Google Gemini", type: "Cloud" },
  { name: "OpenRouter", type: "Cloud" },
  { name: "Ollama", type: "Local" },
];

export function Providers() {
  return (
    <section id="providers" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 [mask-image:radial-gradient(ellipse_at_center,white,transparent_80%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6">
            Bring Your Own Intelligence
          </h2>
          <p className="text-xl md:text-2xl text-foreground/70 mb-10">
            Use cloud AI providers or run completely local. You have full control over where your data goes.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-card border border-white/10 text-base font-medium">
              <Key className="w-5 h-5 text-primary" />
              <span className="text-foreground/90">BYOK Supported</span>
            </div>
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-card border border-white/10 text-base font-medium">
              <Server className="w-5 h-5 text-secondary" />
              <span className="text-foreground/90">Local Models Supported</span>
            </div>
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-card border border-white/10 text-base font-medium">
              <Lock className="w-5 h-5 text-green-400" />
              <span className="text-foreground/90">Privacy Friendly</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
          {providers.map((provider, index) => (
            <motion.div
              key={provider.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center p-8 rounded-3xl bg-card/50 border border-white/5 backdrop-blur-sm hover:bg-card hover:border-primary/30 transition-all"
            >
              <span className="text-2xl font-bold text-foreground mb-3">{provider.name}</span>
              <div className="flex items-center gap-2 text-sm font-medium text-foreground/50">
                <CheckCircle2 className="w-4 h-4" />
                {provider.type} Support
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
