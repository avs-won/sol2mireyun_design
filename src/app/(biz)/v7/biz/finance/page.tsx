import type { Metadata } from "next";
import FinancePage from "@/drafts/v7/biz/pages/FinancePage";

export const metadata: Metadata = {
  title: "IP금융",
  description: "정책자금 융자·보증, 정부지원사업, IP담보·가치평가, 투자유치, 기술이전 연계자금",
};

export default function BizFinanceKoPage() {
  return <FinancePage locale="ko" />;
}
