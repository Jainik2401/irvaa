export type Integration = {
  name: string;
  /** Path to a logo in /public, e.g. "/icons/integrations/shopify.svg". Leave unset to show the monogram. */
  logo?: string;
  monogram: string;
  color: string;
  textColor?: string;
};

/** Marketplaces shown in the hero marquee. */
export const integrations: Integration[] = [
  { name: "Amazon", monogram: "a", color: "#111827", textColor: "#ff9900" },
  { name: "Flipkart", monogram: "f", color: "#2874f0", textColor: "#ffe500" },
  { name: "Meesho", monogram: "m", color: "#e11d74" },
  { name: "Ajio", monogram: "AJ", color: "#2c4152" },
  { name: "Myntra", monogram: "M", color: "#ff3f6c" },
  { name: "Snapdeal", monogram: "S", color: "#e40046" },
  { name: "JioMart", monogram: "J", color: "#0a3a8c" },
  { name: "Nykaa", monogram: "N", color: "#fc2779" },
];
