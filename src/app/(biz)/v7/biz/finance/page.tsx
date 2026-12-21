import type { Metadata } from "next";
import FinancePage from "@/drafts/v7/biz/pages/FinancePage";

export const metadata: Metadata = {
  title: "IP 금융",
  description: "대출 · 보증부터 보조금, 출연자금, 투자연계, 일반 투자까지 다섯 가지 자금 비교와 기술이전 자금 로드맵",
};

export default function BizFinanceKoPage() {
  return <FinancePage locale="ko" />;
}
