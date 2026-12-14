import type { Metadata } from "next";
import HomePage from "@/drafts/v7/dream/pages/HomePage";

export const metadata: Metadata = {
  title: { absolute: "사단법인 꿈을 키우는 세상" },
  description:
    "꿈을 현실로 만들어 주기 위한 작은 실천. 청소년 · 청장년 · 취약계층 · 학부모와 함께하는 비영리 사단법인.",
};

export default function DreamHomeKoPage() {
  return <HomePage locale="ko" />;
}
