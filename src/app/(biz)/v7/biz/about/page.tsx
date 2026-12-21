import type { Metadata } from "next";
import AboutPage from "@/drafts/v7/biz/pages/AboutPage";

export const metadata: Metadata = {
  title: "회사소개",
  description: "㈜솔투미래연 대표 인사말, 회사 개요, 관계사, 지정·협력기관, 오시는 길",
};

export default function BizAboutKoPage() {
  return <AboutPage locale="ko" />;
}
