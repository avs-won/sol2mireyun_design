import type { Metadata } from "next";
import GrowthPage from "@/drafts/v7/biz/pages/GrowthPage";

export const metadata: Metadata = {
  title: "기업성장",
  description: "벤처 · 이노비즈 · 메인비즈 등 기업 인증과 연구조직, 연구소기업 설립과 세금 감면",
};

export default function BizGrowthKoPage() {
  return <GrowthPage locale="ko" />;
}
