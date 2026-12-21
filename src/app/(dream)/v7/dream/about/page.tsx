import type { Metadata } from "next";
import AboutPage from "@/drafts/v7/dream/pages/AboutPage";

export const metadata: Metadata = {
  title: "법인소개",
  description: "(사)꿈을 키우는 세상 인사말, 법인개요, 연혁, 조직도, 오시는 길.",
};

export default function DreamAboutKoPage() {
  return <AboutPage locale="ko" />;
}
