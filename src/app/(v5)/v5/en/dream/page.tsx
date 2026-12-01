import type { Metadata } from "next";
import AffiliatePage from "@/drafts/v5/components/AffiliatePage";

export const metadata: Metadata = {
  title: "Growing Dreams Association — SOL2 MIREYUN GROUP",
};

export default function V5DreamEnPage() {
  return <AffiliatePage slug="dream" locale="en" />;
}
