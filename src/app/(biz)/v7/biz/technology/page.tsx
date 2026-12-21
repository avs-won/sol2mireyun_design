import type { Metadata } from "next";
import TechnologyPage from "@/drafts/v7/biz/pages/TechnologyPage";

export const metadata: Metadata = {
  title: "기술사업화",
  description: "수요 기업 발굴, 기술소개서(SMK), 사업화 경로, 산학 과제",
};

export default function BizTechnologyKoPage() {
  return <TechnologyPage locale="ko" />;
}
