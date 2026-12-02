import type { Metadata } from "next";
import BusinessPortalStub from "@/drafts/v6/components/BusinessPortalStub";

export const metadata: Metadata = {
  title: "사단법인 꿈을 키우는 세상 — 독립 사이트 연결",
  description: "사단법인 꿈을 키우는 세상(dream.mireyun.com) 독립 홈페이지 연결 안내입니다.",
};

export default function V6DreamKoPage() {
  return <BusinessPortalStub slug="dream" locale="ko" />;
}
