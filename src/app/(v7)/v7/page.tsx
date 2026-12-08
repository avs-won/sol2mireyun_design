import type { Metadata } from "next";
import GroupPage from "@/drafts/v7/components/GroupPage";

export const metadata: Metadata = {
  alternates: {
    canonical: "/v7",
    languages: {
      ko: "/v7",
      en: "/v7/en",
    },
  },
  openGraph: {
    locale: "ko_KR",
    url: "/v7",
  },
};

export default function V7KoPage() {
  return <GroupPage locale="ko" />;
}
