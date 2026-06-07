import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "InfraMind - AI-Native Infrastructure Intelligence",
    template: "%s | InfraMind"
  },
  description: "Understand infrastructure in seconds. Detect security risks, visualize architecture, analyze dependencies, and reason over Terraform, Kubernetes, and Docker using modern AI models and local-first infrastructure cognition.",
  keywords: [
    "terraform",
    "kubernetes",
    "docker",
    "devops",
    "infrastructure",
    "vscode extension",
    "infrastructure visualization",
    "security analysis",
    "infrastructure intelligence"
  ],
  authors: [{ name: "Aryan Kapoor (Keninjavelas)", url: "https://github.com/Keninjavelas" }],
  creator: "Aryan Kapoor (Keninjavelas)",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://inframind.example.com", // Placeholder until deployment
    title: "InfraMind - AI-Native Infrastructure Intelligence",
    description: "Understand infrastructure in seconds. Detect security risks, visualize architecture, analyze dependencies, and reason over Terraform, Kubernetes, and Docker.",
    siteName: "InfraMind",
  },
  twitter: {
    card: "summary_large_image",
    title: "InfraMind - AI-Native Infrastructure Intelligence",
    description: "Understand infrastructure in seconds. Detect security risks, visualize architecture, analyze dependencies, and reason over Terraform, Kubernetes, and Docker.",
    creator: "@Keninjavelas",
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};
