import type { Metadata } from "next";
import HomePage from "@/drafts/v7/dream/pages/HomePage";

export const metadata: Metadata = {
  title: { absolute: "사단법인 꿈을 키우는 세상" },
  description:
    "청소년과 취약계층, 학부모를 위한 연극·음악 교육과 공연, 나눔 사업을 운영하는 비영리 사단법인입니다.",
};

export default function DreamHomeKoPage() {
  return <HomePage locale="ko" />;
}
