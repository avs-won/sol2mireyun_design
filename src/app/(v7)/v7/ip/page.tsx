import type { Metadata } from "next";
import BusinessPortalStub from "@/drafts/v7/components/BusinessPortalStub";

export const metadata: Metadata = {
  title: "국제특허법률사무소 미래연 — 독립 사이트 연결",
  description: "국제특허법률사무소 미래연(ip.mireyun.com) 독립 홈페이지 연결 안내입니다.",
};

export default function V7IpKoPage() {
  return <BusinessPortalStub slug="ip" locale="ko" />;
}
