export type Faq = { question: string; answer: string };

export const faqPage = {
  eyebrow: "Frequently Asked Questions",
  description: "Everything you need to know about IRVAA AI platform, marketplace integrations, multi-channel synchronization, and plans.",
};

export const faqs: Faq[] = [
  {
    question: "How quickly does IRVAA AI synchronize inventory across connected marketplaces?",
    answer:
      "IRVAA AI helps sellers manage inventory across connected marketplaces from one centralized platform. When an order or stock update is received, IRVAA AI processes the information and updates available inventory across supported channels. Synchronization time depends on marketplace API availability, connection status, and processing time. This helps sellers maintain more accurate stock levels and reduce the risk of overselling.",
  },
  {
    question: "What is IRVAA AI and how can it help my business?",
    answer:
      "IRVAA AI is an AI-powered e-commerce management platform that helps sellers manage marketplace operations, product listings, inventory, orders, research, and business activities from one centralized dashboard.",
  },
  {
    question: "Which marketplaces can I connect with IRVAA AI?",
    answer:
      "IRVAA AI is designed to support multiple marketplaces, including Amazon, Flipkart, Meesho, Myntra, and AJIO. Available integrations depend on marketplace API access and platform support.",
  },
  {
    question: "Do I need technical knowledge to use IRVAA AI?",
    answer:
      "No. IRVAA AI is designed with a simple and user-friendly interface. Sellers can connect supported accounts, manage operations, and use AI-powered tools without needing advanced technical knowledge.",
  },
  {
    question: "Can I manage multiple marketplace accounts from one dashboard?",
    answer:
      "Yes. IRVAA AI is designed to bring supported marketplace accounts together in one dashboard, helping you monitor products, orders, inventory, and business performance in one place.",
  },
  {
    question: "Can IRVAA AI create product titles and descriptions automatically?",
    answer:
      "Yes. IRVAA AI uses AI-powered tools to help generate product titles, descriptions, bullet points, keywords, and listing content based on the product information you provide.",
  },
  {
    question: "Can IRVAA AI help me find winning products and research competitors?",
    answer:
      "Yes. IRVAA AI is designed to help sellers research product opportunities, analyse competitors, explore market trends, and make better product decisions using AI-powered insights.",
  },
  {
    question: "Can IRVAA AI manage my orders and inventory?",
    answer:
      "IRVAA AI helps sellers monitor orders and inventory across supported connected marketplaces. Available automation and synchronization depend on the marketplace integration and permissions.",
  },
  {
    question: "Can IRVAA AI automatically handle marketplace tasks?",
    answer:
      "Yes. IRVAA AI includes AI-powered agents and automation features designed to assist with repetitive e-commerce tasks. Certain actions may require seller approval or authorisation before execution.",
  },
  {
    question: "Do I need separate subscriptions for different marketplaces?",
    answer:
      "IRVAA AI is designed to help manage multiple supported marketplaces through one platform subscription. Available features, integrations, and usage limits depend on your selected subscription plan.",
  },
  {
    question: "Can I cancel my IRVAA AI subscription whenever I want?",
    answer:
      "Yes. You can cancel your monthly or yearly subscription at any time. After cancellation, access generally continues until the end of your paid subscription period. Subscription payments are non-refundable except for genuine billing or verified technical payment errors.",
  },
];

export const faqCta = {
  title: "Still have questions about your operations?",
  description: "Our solutions engineering team is on standby to assist with workflow architecture, pricing calculators, or custom warehouse routing.",
  primary: { label: "Talk with our specialists", href: "/contact" },
  secondary: { label: "Explore all features", href: "/services" },
};
