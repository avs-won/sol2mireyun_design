import type { Metadata } from "next";
import AboutPage from "@/drafts/v7/ip/pages/AboutPage";

export const metadata: Metadata = {
  title: "사무소 소개",
  description: "前 특허청 심사관 대표 변리사, 전문 인력, 지정 · 인증, 오시는 길",
};

export default function IpAboutKoPage() {
  return <AboutPage locale="ko" />;
}
