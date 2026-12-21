import type { Metadata } from "next";
import GrowthPage from "@/drafts/v7/biz/pages/GrowthPage";

export const metadata: Metadata = {
  title: "기업인증·연구소",
  description: "벤처·이노비즈·메인비즈 등 기업인증 취득, 기업부설연구소와 연구소기업 설립",
};

export default function BizGrowthKoPage() {
  return <GrowthPage locale="ko" />;
}
