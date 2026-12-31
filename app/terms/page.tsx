import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { termsOfService } from "@/lib/content/legal";

export const metadata: Metadata = { title: "Terms & Conditions", description: termsOfService.description };

export default function TermsPage() {
  return <LegalPage document={termsOfService} />;
}
