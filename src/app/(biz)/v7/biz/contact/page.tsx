import type { Metadata } from "next";
import ContactPage from "@/drafts/v7/biz/pages/ContactPage";

export const metadata: Metadata = {
  title: "진단 · 상담",
  description: "여섯 문항 기업 사전진단과 상담 신청",
};

export default function BizContactKoPage() {
  return <ContactPage locale="ko" />;
}
