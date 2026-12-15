import type { Metadata } from "next";
import HomePage from "@/drafts/v7/ip/pages/HomePage";

export const metadata: Metadata = {
  title: { absolute: "국제특허법률사무소 미래연" },
  description: "기술이전과 사업화까지 내다보는 특허 출원 — 선행기술조사 · 명세서 · 심사 대응 · 등급별 특허 관리",
};

export default function IpHomeKoPage() {
  return <HomePage locale="ko" />;
}
