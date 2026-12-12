import type { Metadata } from "next";
import BusinessDetailPage from "@/drafts/v7/components/BusinessDetailPage";

export const metadata: Metadata = {
  title: "㈜솔투미래연 — 미래연 그룹",
  description: "IP 금융 자금 5종, 기술이전 연계 자금, 연구소기업 설립, 기술마케팅과 수요 기업 발굴, 산학협력 과제 연계.",
};

export default function V7BizKoPage() {
  return <BusinessDetailPage slug="biz" locale="ko" />;
}
