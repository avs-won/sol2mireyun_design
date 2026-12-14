import type { Metadata } from "next";
import NewsPage from "@/drafts/v7/dream/pages/NewsPage";

export const metadata: Metadata = {
  title: "활동 · 소식",
  description: "공지, 보도, 활동 기록과 연간 기부금 모금액 및 활용실적 공개.",
};

export default function DreamNewsKoPage() {
  return <NewsPage locale="ko" />;
}
