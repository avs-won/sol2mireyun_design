import type { Metadata } from "next";
import HomePage from "@/drafts/v7/biz/pages/HomePage";

export const metadata: Metadata = {
  description: "기술을 가치로, 가치를 성장으로. IP 금융 · 기술사업화 · 기업성장 전문기업",
};

export default function BizHomeKoPage() {
  return <HomePage locale="ko" />;
}
