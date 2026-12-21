import type { Metadata } from "next";
import SupportPage from "@/drafts/v7/dream/pages/SupportPage";

export const metadata: Metadata = {
  title: "후원·참여",
  description: "(사)꿈을 키우는 세상 후원 안내, 프로그램 참여, 기업·기관 협력, 기부금 공시.",
};

export default function DreamSupportKoPage() {
  return <SupportPage locale="ko" />;
}
