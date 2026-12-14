import type { Metadata } from "next";
import HomePage from "@/drafts/v7/dream/pages/HomePage";

export const metadata: Metadata = {
  title: { absolute: "Growing Dreams Association" },
  description:
    "Small acts that turn dreams into reality — a non-profit working with youth, young adults, vulnerable communities and parents.",
};

export default function DreamHomeEnPage() {
  return <HomePage locale="en" />;
}
