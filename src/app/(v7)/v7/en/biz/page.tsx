import type { Metadata } from "next";
import BusinessDetailPage from "@/drafts/v7/components/BusinessDetailPage";

export const metadata: Metadata = {
  title: "Sol2 Mireyun Co., Ltd. — Mireyun Group",
  description: "IP finance, technology transfer funding, research institute companies, technology marketing, and industry–academia programs.",
};

export default function V7BizEnPage() {
  return <BusinessDetailPage slug="biz" locale="en" />;
}
