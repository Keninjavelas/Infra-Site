"use client";

import { motion } from "framer-motion";
import { ShieldCheck, FileCode2, Cpu, Key } from "lucide-react";

export function LocalFirst() {
  return (
    <section className="py-24 bg-card/50 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 text-base text-green-400 mb-8 border border-green-500/20">
                <ShieldCheck className="w-5 h-5" />
                Secure by design
              </div>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-8 leading-tight">
                Your Infrastructure <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                  Stays Yours
                </span>
              </h2>
              <p className="text-xl md:text-2xl text-foreground/70 mb-10 leading-relaxed">
                InfraMind parses Terraform, Kubernetes, and Docker locally. 
                Infrastructure files never need to leave your machine. 
                AI is an optional reasoning layer.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-5 p-6 rounded-2xl bg-background border border-card">
                  <div className="p-4 bg-primary/10 rounded-xl">
                    <Cpu className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground mb-1">Built-in Access</h4>
                    <p className="text-base text-foreground/60">Use our secure, server-side Groq integration.</p>
                  </div>
                </div>
                <div className="flex items-center gap-5 p-6 rounded-2xl bg-background border border-card">
                  <div className="p-4 bg-purple-500/10 rounded-xl">
                    <Key className="w-8 h-8 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground mb-1">Personal API Keys</h4>
                    <p className="text-base text-foreground/60">Bring your own keys for OpenAI, Anthropic, or Gemini.</p>
                  </div>
                </div>
                <div className="flex items-center gap-5 p-6 rounded-2xl bg-background border border-card">
                  <div className="p-4 bg-orange-500/10 rounded-xl">
                    <FileCode2 className="w-8 h-8 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground mb-1">Local Models</h4>
                    <p className="text-base text-foreground/60">Run completely offline with local Ollama models.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-green-500/20 to-blue-500/20 rounded-3xl blur-3xl -z-10" />
            <div className="bg-card border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-32 bg-green-500/10 blur-[100px] rounded-full" />
              <ShieldCheck className="w-24 h-24 text-green-400/50 mb-8 mx-auto" />
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-2 bg-foreground/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-green-400/50 to-blue-500/50"
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center text-sm font-medium text-foreground/50">
                Parsing infrastructure locally...
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
