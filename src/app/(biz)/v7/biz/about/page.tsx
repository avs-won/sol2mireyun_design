import type { Metadata } from "next";
import AboutPage from "@/drafts/v7/biz/pages/AboutPage";

export const metadata: Metadata = {
  title: "회사 소개",
  description: "미션과 비전, 그룹 안의 역할, 대표 소개, 협력 네트워크, 오시는 길",
};

export default function BizAboutKoPage() {
  return <AboutPage locale="ko" />;
}
