import type { Metadata } from "next";
import NewsPage from "@/drafts/v7/dream/pages/NewsPage";

export const metadata: Metadata = {
  title: { absolute: "News | Growing Dreams Association" },
  description: "Notices, press, activities and annual donation reports.",
};

export default function DreamNewsEnPage() {
  return <NewsPage locale="en" />;
}
