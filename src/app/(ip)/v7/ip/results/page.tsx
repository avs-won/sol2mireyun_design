import type { Metadata } from "next";
import ResultsPage from "@/drafts/v7/ip/pages/ResultsPage";

export const metadata: Metadata = {
  title: "수행 실적",
  description: "IP 컨설팅, 기술설계, 특허맵·기술조사 수행 실적",
};

export default function IpResultsKoPage() {
  return <ResultsPage locale="ko" />;
}
