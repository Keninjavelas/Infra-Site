import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Features } from "@/components/Features";
import { Providers } from "@/components/Providers";
import { LocalFirst } from "@/components/LocalFirst";
import { Screenshots } from "@/components/Screenshots";
import { Comparison } from "@/components/Comparison";
import { Roadmap } from "@/components/Roadmap";
import { OpenSource } from "@/components/OpenSource";
import { Creator } from "@/components/Creator";
import { InstallCTA } from "@/components/InstallCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <Providers />
      <LocalFirst />
      <Screenshots />
      <Comparison />
      <Roadmap />
      <OpenSource />
      <Creator />
      <InstallCTA />
    </>
  );
}
