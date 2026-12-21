import type { Metadata } from "next";
import NewsPage from "@/drafts/v7/dream/pages/NewsPage";

export const metadata: Metadata = {
  title: { absolute: "News | Growing Dreams Association" },
  description: "Notices, press coverage and activity photos.",
};

export default function DreamNewsEnPage() {
  return <NewsPage locale="en" />;
}
