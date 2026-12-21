import type { Metadata } from "next";
import PracticePage from "@/drafts/v7/ip/pages/PracticePage";

export const metadata: Metadata = {
  title: "업무 분야",
  description: "특허·실용신안, 상표·디자인, 해외출원, 심판·분쟁, 선행기술조사·특허맵, 특허 포트폴리오 관리",
};

export default function IpPracticeKoPage() {
  return <PracticePage locale="ko" />;
}
