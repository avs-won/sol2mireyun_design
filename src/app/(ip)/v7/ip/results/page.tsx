import type { Metadata } from "next";
import ResultsPage from "@/drafts/v7/ip/pages/ResultsPage";

export const metadata: Metadata = {
  title: "수행 실적",
  description: "IP 컨설팅 · 기술설계 · 특허맵 수행 실적을 분류와 기술 분야별로",
};

export default function IpResultsKoPage() {
  return <ResultsPage locale="ko" />;
}
