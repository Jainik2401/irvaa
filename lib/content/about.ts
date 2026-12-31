import { Box, ChartLine, Eye, Rocket, ShieldCheck, Star, Target, Users, Zap } from "lucide-react";
import type { StatCardData } from "@/components/cards/stat-card";

export const aboutPage = {
  hero: {
    badge: "About IRVAA",
    description:
      "IRVAA is a next-generation AI-powered commerce operations platform designed to transform the way businesses manage and scale their e-commerce operations. By bringing together intelligent automation, marketplace management, product optimization, advertising intelligence, inventory synchronization, and real-time analytics into one unified ecosystem, IRVAA empowers businesses to operate smarter, faster, and more efficiently. Our mission is to eliminate complexity, unlock new growth opportunities, and help brands scale effortlessly across every marketplace. With IRVAA, businesses don’t just manage operations — they accelerate growth with intelligence.",
  },
  highlights: [
    {
      icon: Rocket,
      title: "AI-Powered Automation",
      description: "Automate repetitive tasks, streamline workflows, and save valuable time with intelligent AI solutions.",
      tags: ["Work Smarter • Grow Faster"],
    },
    {
      icon: ChartLine,
      title: "Unified Commerce Management",
      description: "Manage Amazon, Flipkart, Shopify and more from one powerful dashboard with real-time insights and seamless control.",
      tags: ["One Platform • Total Control"],
    },
    {
      icon: Box,
      title: "Smart Business Growth",
      description: "Optimize your operations, boost performance, and unlock new growth opportunities with data-driven intelligence.",
      tags: ["Analyze • Optimize • Scale"],
    },
    {
      icon: ShieldCheck,
      title: "Reliable & Secure",
      description: "Your data and business are always protected with enterprise-grade security and unmatched reliability.",
      tags: ["Safe. Secure. Always."],
    },
  ],
  mission: {
    badge: "Our Mission",
    icon: Target,
    image: { src: "/images/about/mission-marketplaces.webp", width: 1200, height: 650, alt: "Laptop running IRVAA, connected to Amazon, Flipkart, Shopify and AI services" },
    paragraphs: [
      "Our mission is to revolutionize e-commerce operations through intelligent AI automation, simplify complex workflows, and empower businesses to maximize efficiency, profitability, and sustainable growth across every marketplace.",
    ],
  },
  vision: {
    badge: "Our Vision",
    icon: Eye,
    image: { src: "/images/about/vision-growth.webp", width: 1200, height: 698, alt: "Glowing globe with rising sales bars and an upward arrow" },
    paragraphs: [
      "Our vision is to redefine the future of e-commerce through intelligent AI and innovation.",
      "We aim to empower businesses with smarter automation and seamless operations.",
      "By eliminating complexity and unlocking new opportunities, we strive to enable limitless growth.",
      "Building a future where every business can scale globally with intelligence and confidence.",
    ],
  },
  stats: [
    { icon: Box, value: 10, suffix: "K+", label: "Businesses Empowered" },
    { icon: Zap, value: 99.9, decimals: 1, suffix: "%", label: "System Uptime" },
    { icon: Users, value: 50, suffix: "+", label: "Active Partners" },
    { icon: Star, value: 4.8, decimals: 1, suffix: "/5", label: "Customer Satisfaction" },
  ] satisfies StatCardData[],
  cta: {
    title: "Let’s Grow Together with IRVAA",
    description: "Automate, Optimize and Scale your e-commerce business with the power of AI.",
    action: { label: "Get Started", href: "/contact" },
  },
};
