import type { Metadata } from "next";
import ContactPage from "@/drafts/v7/biz/pages/ContactPage";

export const metadata: Metadata = {
  title: "고객지원",
  description: "온라인 상담 신청, 컨설팅 절차, 자주 묻는 질문, 기업 사전진단",
};

export default function BizContactKoPage() {
  return <ContactPage locale="ko" />;
}
