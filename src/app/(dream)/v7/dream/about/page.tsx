import type { Metadata } from "next";
import AboutPage from "@/drafts/v7/dream/pages/AboutPage";

export const metadata: Metadata = {
  title: "법인 소개",
  description: "인사말, 연혁, 조직, 오시는 길 — (사)꿈을 키우는 세상을 소개합니다.",
};

export default function DreamAboutKoPage() {
  return <AboutPage locale="ko" />;
}
