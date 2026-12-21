import type { Metadata } from "next";
import HomePage from "@/drafts/v7/biz/pages/HomePage";

export const metadata: Metadata = {
  description: "특허와 기술을 보유한 기업의 자금 조달, 기술거래, 기업인증을 지원하는 기술사업화 컨설팅 회사 ㈜솔투미래연",
};

export default function BizHomeKoPage() {
  return <HomePage locale="ko" />;
}
