import type { Metadata } from "next";
import TechnologyPage from "@/drafts/v7/biz/pages/TechnologyPage";

export const metadata: Metadata = {
  title: "기술거래·사업화",
  description: "기술이전 중개, 기술마케팅, 기술소개서(SMK) 제작, 사업화 전략 수립, 산학협력",
};

export default function BizTechnologyKoPage() {
  return <TechnologyPage locale="ko" />;
}
