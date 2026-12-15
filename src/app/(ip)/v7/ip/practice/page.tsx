import type { Metadata } from "next";
import PracticePage from "@/drafts/v7/ip/pages/PracticePage";

export const metadata: Metadata = {
  title: "업무 분야",
  description: "선행기술조사 · 특허맵, 출원 · 명세서, 등급별 특허 관리, 심사 · 분쟁 대응, 대학 · 연구기관 서비스",
};

export default function IpPracticeKoPage() {
  return <PracticePage locale="ko" />;
}
