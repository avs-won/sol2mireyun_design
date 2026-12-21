import type { Metadata } from "next";
import NewsPage from "@/drafts/v7/dream/pages/NewsPage";

export const metadata: Metadata = {
  title: "알림마당",
  description: "(사)꿈을 키우는 세상 공지·소식과 보도자료, 활동사진.",
};

export default function DreamNewsKoPage() {
  return <NewsPage locale="ko" />;
}
