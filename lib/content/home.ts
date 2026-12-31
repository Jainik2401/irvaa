import {
  ChartColumn,
  ChartLine,
  ChartPie,
  FilePenLine,
  Globe,
  KeyRound,
  Megaphone,
  Package,
  RefreshCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Tag,
  Target,
  Zap,
  type LucideIcon,
} from "lucide-react";

/** Icons are Lucide placeholders — swap any of them for a custom icon later. */
export type IconItem = { icon: LucideIcon; title: string; description: string };

/* ---------------------------------------------------------------- Hero */

export const hero = {
  badge: "Your 24*7 AI Business Manager",
  title: "IRVAA is your 24/7 AI Manager for Amazon, Flipkart, Meesho & more.",
  description:
    "Product research, listings, orders, ads, inventory and profit & loss, all managed for you.",
};

/* ---------------------------------------------------------------- About */

export const about = {
  description:
    "IRVAA is your all-in-one AI assistant designed to simplify and automate your entire e-commerce business. From product listings and order management to analytics and ad campaigns, manage everything seamlessly across multiple marketplaces. Save time, boost efficiency, and accelerate your business growth — all from one intelligent platform.",
  pillars: [
    {
      icon: Globe,
      title: "Unified Marketplace Management",
      description: "Connect multiple marketplaces and manage listings, orders, inventory, and operations from one centralized platform.",
    },
    {
      icon: Zap,
      title: "Intelligent AI Automation",
      description: "Automate repetitive tasks, optimize workflows, and simplify your daily e-commerce operations with intelligent AI.",
    },
    {
      icon: ShieldCheck,
      title: "Data-Driven Growth",
      description: "Unlock actionable insights, optimize advertising performance, and make smarter decisions to scale your business.",
    },
  ] satisfies IconItem[],
};

/* ---------------------------------------------------------------- Features */

export const featuresIntro =
  "Everything your business needs to run smarter. One platform to automate workflows, manage operations, and unlock scalable growth across every marketplace.";

export const features: IconItem[] = [
  {
    icon: Search,
    title: "Product Research",
    description: "Discover high-potential products with AI-powered market research. Analyze demand, trends, competition, and profitability to uncover winning opportunities.",
  },
  {
    icon: FilePenLine,
    title: "Create High Converting Listing",
    description: "Generate compelling product titles, descriptions, and bullet points that attract customers, improve visibility, and drive more conversions.",
  },
  {
    icon: Target,
    title: "Listing Optimization",
    description: "Optimize your product listings with AI-driven insights. Enhance content, keywords, and attributes to improve search rankings and maximize sales.",
  },
  {
    icon: Megaphone,
    title: "Advertising AI",
    description: "Automate and optimize ad campaigns with intelligent AI. Monitor performance, manage budgets, and maximize your advertising ROI.",
  },
  {
    icon: KeyRound,
    title: "Keyword Research",
    description: "Discover high-performing keywords with AI-powered research. Identify relevant search terms to boost product visibility and attract the right customers.",
  },
  {
    icon: Tag,
    title: "Pricing Intelligence",
    description: "Make smarter pricing decisions with real-time market insights. Analyze competitors, demand, and profitability to stay competitive and maximize margins.",
  },
  {
    icon: ShieldAlert,
    title: "Account Health",
    description: "Monitor your marketplace account health with intelligent alerts and insights. Identify potential issues and maintain compliance to protect your seller account.",
  },
  {
    icon: Package,
    title: "Inventory Sync",
    description: "Synchronize inventory across multiple marketplaces in real time. Prevent overselling, reduce stock errors, and maintain accurate inventory levels.",
  },
  {
    icon: ChartColumn,
    title: "Analytics & Reports",
    description: "Get actionable insights into sales, revenue, profit, and performance. Track business metrics with intelligent dashboards and detailed reports.",
  },
  {
    icon: ShoppingCart,
    title: "Order Management",
    description: "Manage orders from every marketplace in one centralized dashboard. Automate order processing, tracking, and fulfillment for seamless operations.",
  },
  {
    icon: RefreshCcw,
    title: "RTO Management",
    description: "Reduce Return-to-Origin losses with AI-powered RTO insights. Identify risky orders, analyze return patterns, and optimize delivery success rates.",
  },
];

/* ---------------------------------------------------------------- Platform tabs */

export type PlatformTab = {
  id: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  bars: { label: string; value: number }[];
};

export const platformTabs: PlatformTab[] = [
  {
    id: "orders",
    label: "Orders",
    title: "Every order, one queue",
    description: "Automate allocation and routing rules so orders reach the right warehouse instantly.",
    points: ["Centralized order management", "Automated order processing", "Real-time shipment tracking"],
    bars: [
      { label: "Marketplaces", value: 92 },
      { label: "Website", value: 76 },
      { label: "Retail stores", value: 58 },
    ],
  },
  {
    id: "inventory",
    label: "Inventory",
    title: "One stock count, everywhere",
    description: "Sync available-to-sell quantities across every channel the moment stock moves.",
    points: ["Real-time channel sync", "Safety-stock buffers", "Low-stock alerts"],
    bars: [
      { label: "Sync accuracy", value: 99 },
      { label: "Channels connected", value: 84 },
      { label: "Stock-out reduction", value: 63 },
    ],
  },
  {
    id: "advertising",
    label: "Advertising",
    title: "Ads that pay for themselves",
    description: "Let AI tune bids and budgets so every rupee of ad spend works harder.",
    points: ["Smart bid recommendations", "Wasted spend detection", "ACOS & ROAS tracking"],
    bars: [
      { label: "ROAS improvement", value: 72 },
      { label: "Wasted spend cut", value: 64 },
      { label: "Campaigns automated", value: 88 },
    ],
  },
  {
    id: "analytics",
    label: "Analytics",
    title: "Every number, one dashboard",
    description: "See revenue, margins and performance across channels in real time.",
    points: ["Unified business dashboard", "SKU-level profitability", "Scheduled reports"],
    bars: [
      { label: "Data freshness", value: 97 },
      { label: "Channels covered", value: 90 },
      { label: "Report time saved", value: 70 },
    ],
  },
];

/* ---------------------------------------------------------------- Highlights */

export type HighlightStat = { value: string; countTo?: number; suffix?: string; title: string; description: string };

export const highlightStats: HighlightStat[] = [
  { value: "11+", countTo: 11, suffix: "+", title: "AI-Powered Features", description: "All-in-one e-commerce automation" },
  { value: "24/7", title: "AI Availability", description: "Always-on business assistance" },
  { value: "1", countTo: 1, title: "Unified Platform", description: "Every workflow in one place" },
  { value: "AI", title: "Intelligent Automation", description: "Smarter, faster operations" },
];

/* ---------------------------------------------------------------- How it works */

export const processSteps = [
  { title: "Connect", description: "Link marketplaces, stores and carriers in a few clicks." },
  { title: "Sync", description: "Orders and stock flow in real time to one dashboard." },
  { title: "Automate", description: "Rules allocate, route and ship every order for you." },
  { title: "Grow", description: "Use live insights to expand to new channels confidently." },
];

/* ---------------------------------------------------------------- Work smarter */

export const comparison = {
  badge: "The Difference",
  description: "From manual tasks to full automation — with IRVAA, you get more time to focus on growing your business.",
  cta: { label: "See Full Benefits", href: "/services" },
  without: {
    label: "Without IRVAA",
    points: ["Multiple dashboards", "Manual product research", "Repetitive tasks", "Limited insights", "Time-consuming work"],
    image: { src: "/images/home/without-iraa.webp", width: 378, height: 398, alt: "Stressed seller holding his head at a laptop" },
  },
  with: {
    label: "With IRVAA",
    points: ["Centralised dashboard", "AI-assisted research", "Automation workflows", "Powerful analytics", "More business growth"],
    image: { src: "/images/home/with-iraa.webp", width: 312, height: 304, alt: "Happy seller giving a thumbs up at his laptop" },
  },
};

/* ---------------------------------------------------------------- Profit & loss */

export const profitInsights = {
  description: "Get real-time profit and loss insights across all channels, optimize your margins, and grow your business profitably.",
  points: [
    { icon: ChartLine, title: "Real-Time Profit Tracking", description: "Know your exact profits across marketplaces and sales channels." },
    { icon: ChartPie, title: "Detailed Expense Breakdown", description: "Track shipping, ads, fees and more with complete transparency." },
    { icon: Target, title: "Optimize Margins with AI", description: "Get smart recommendations to improve profitability." },
    { icon: Zap, title: "Make Data-Driven Decisions", description: "Turn insights into action for sustainable business growth." },
  ] satisfies IconItem[],
  summary: [
    { value: "+24.8%", label: "Profit Growth" },
    { value: "18.2%", label: "Net Margin" },
    { value: "₹8.45L+", label: "Total Profit" },
  ],
};

/** Sample figures for the dashboard illustration. */
export const profitDashboard = {
  kpis: [
    { value: "₹8.45L+", label: "Total Profit", change: "+24.8%", tone: "emerald" },
    { value: "₹46.2L", label: "Total Revenue", change: "+18.7%", tone: "sky" },
    { value: "₹37.8L", label: "Total Expenses", change: "+12.1%", tone: "violet" },
    { value: "18.2%", label: "Net Margin", change: "+2.6%", tone: "teal" },
  ],
  /** Profit per weekday in ₹ lakh (y-axis 0–10). */
  trend: [
    { day: "Mon", value: 2.6 },
    { day: "Tue", value: 3.4 },
    { day: "Wed", value: 2.3 },
    { day: "Thu", value: 3.9 },
    { day: "Fri", value: 6.2 },
    { day: "Sat", value: 8.1 },
    { day: "Sun", value: 8.45 },
  ],
  byMarketplace: [
    { label: "Amazon", value: 42.5 },
    { label: "Flipkart", value: 34.7 },
    { label: "Meesho", value: 22.8 },
  ],
};

/* ---------------------------------------------------------------- CTA */

export const cta = {
  title: "Ready to run faster?",
  description: "Join thousands of brands running smarter operations. Get a personalised walkthrough in 15 minutes.",
  primary: { label: "Get started today", href: "/contact" },
};
