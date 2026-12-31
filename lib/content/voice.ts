import { AudioLines, BrainCircuit, Volume2, Zap, type LucideIcon } from "lucide-react";

export const voiceIntro =
  "IRVAA’s AI Voice Assistant transforms complex omnichannel logistics into instant voice commands. Query order statuses, trigger multi-warehouse stock allocations, and inspect profitability hands-free.";

export type VoiceScenario = {
  id: string;
  command: string;
  icon: "box" | "swap" | "chart";
  question: string;
  answer: string;
  card: { title: string; status: string; detail: string; action: string };
};

/** Scripted demo conversations (sample data — no live voice model is connected). */
export const voiceScenarios: VoiceScenario[] = [
  {
    id: "dispatch",
    command: "Amazon dispatch status today?",
    icon: "box",
    question: "Hey IRVAA, how many high-priority orders are pending for Amazon dispatch today?",
    answer:
      "You have 1,420 orders pending today. 890 are already packed and verified for Delhivery manifest. 530 orders in Warehouse B are currently being picked with 99.8% SLA on track.",
    card: {
      title: "Amazon Batch Manifest #DL-9942",
      status: "Ready for Dispatch",
      detail: "1,420 Orders · 890 Packed · Delhivery Pickup at 18:30 IST",
      action: "Generate Delhivery Manifest & Labels",
    },
  },
  {
    id: "reallocate",
    command: "Reallocate 500 units to Delhi hub",
    icon: "swap",
    question: "Hey IRVAA, reallocate 500 units to the Delhi hub.",
    answer:
      "Done. 500 units of Wireless Earbuds are moving from Warehouse B (Mumbai) to the Delhi hub. Channel stock counts update automatically once the transfer is scanned in.",
    card: {
      title: "Stock Transfer #TR-2207",
      status: "In Transit",
      detail: "500 Units · Mumbai → Delhi · ETA 2 days",
      action: "Notify Delhi Hub Team",
    },
  },
  {
    id: "margin",
    command: "Net margin & ROAS this week?",
    icon: "chart",
    question: "Hey IRVAA, what are my net margin and ROAS this week?",
    answer: "Net margin this week is 18.2%, up 2.6 points. Advertising ROAS is 4.3x across Amazon and Flipkart, with Meesho campaigns leading at 5.1x.",
    card: {
      title: "Weekly Performance Snapshot",
      status: "Updated Now",
      detail: "Net Margin 18.2% · ROAS 4.3x · Ad Spend ₹1.9L",
      action: "Open Full P&L Report",
    },
  },
];

export const voiceEngine = {
  name: "IRVAA Voice Engine",
  version: "v4.2",
  chips: ["85ms Latency", "99.4% ASR Accuracy"],
};

export type ArchitectureStep = { icon: LucideIcon; title: string; description: string; tags: string[] };

export const voiceArchitecture = {
  label: "System Architecture",
  title: "Autonomous Voice-to-Action Engine",
  description: "End-to-end data flow: acoustic soundwave stream to atomic multi-channel commits in under 120ms.",
  steps: [
    {
      icon: AudioLines,
      title: "Acoustic Ingestion & Streaming ASR",
      description:
        "Sub-80ms WebRTC voice stream · Neural Whisper-v3 acoustic encoder · 85dB industrial warehouse noise canceler with Hinglish & multi-dialect phonetic support.",
      tags: ["WebRTC Audio", "Whisper-v3 Fast ASR", "Noise Suppression"],
    },
    {
      icon: BrainCircuit,
      title: "Cognitive Commerce LLM Brain",
      description:
        "Domain-tuned Intent Classifier & Named Entity Extractor (SKUs, quantities, warehouse IDs, carrier codes). Tenant memory context with strict zero-oversell safety guardrails.",
      tags: ["Domain Intent LLM", "RBAC Guardrails", "Idempotency Lock"],
    },
    {
      icon: Zap,
      title: "Omnichannel Execution & WMS Gateway",
      description:
        "Real-time distributed ledger commits across Amazon SP-API, Flipkart, Meesho, Shopify, and on-premise barcode PDT scanners with sub-15ms sync guarantees.",
      tags: ["Marketplace APIs", "WMS Scanner IoT", "Sub-15ms Sync"],
    },
    {
      icon: Volume2,
      title: "Neural Voice Feedback & UI Push",
      description:
        "Low-latency neural voice synthesis confirmation with simultaneous WebSocket telemetry broadcast to manager dashboards, mobile tablets, and automated sorting conveyors.",
      tags: ["Neural TTS", "WebSocket Event", "Live UI Broadcast"],
    },
  ] satisfies ArchitectureStep[],
  metrics: [
    { value: "< 85ms", label: "Voice-to-Intent" },
    { value: "100%", label: "Idempotent Lock" },
    { value: "15+", label: "Dialects Handled" },
    { value: "0.00%", label: "Oversell Rate" },
  ],
};
