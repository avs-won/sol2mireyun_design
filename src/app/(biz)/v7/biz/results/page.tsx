import type { Metadata } from "next";
import ResultsPage from "@/drafts/v7/biz/pages/ResultsPage";

export const metadata: Metadata = {
  title: "수행실적",
  description: "IP 컨설팅, 사업화 컨설팅, 특허맵·기술조사 수행실적",
};

export default function BizResultsKoPage() {
  return <ResultsPage locale="ko" />;
}
