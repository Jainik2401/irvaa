import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { privacyPolicy } from "@/lib/content/legal";

export const metadata: Metadata = { title: "Privacy Policy", description: privacyPolicy.description };

export default function PrivacyPage() {
  return <LegalPage document={privacyPolicy} />;
}
