import type { Metadata } from "next";
import BusinessDetailPage from "@/drafts/v7/components/BusinessDetailPage";

export const metadata: Metadata = {
  title: "국제특허법률사무소 미래연 — 미래연 그룹",
  description: "선행기술조사, 명세서·출원, 기술 등급별 특허 관리, 최신 심사 트렌드 대응, 대학·연구기관 전담 서비스.",
};

export default function V7IpKoPage() {
  return <BusinessDetailPage slug="ip" locale="ko" />;
}
