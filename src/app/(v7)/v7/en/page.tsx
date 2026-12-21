import type { Metadata } from "next";
import GroupPage from "@/drafts/v7/components/GroupPage";

const title = "Mireyun Group | SOL2 MIREYUN GROUP";
const description =
  "Mireyun Group: Mireyun International Patent & Law Firm, Sol2 Mireyun Co., Ltd. and Growing Dreams Association.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/v7/en",
    languages: {
      ko: "/v7",
      en: "/v7/en",
    },
  },
  openGraph: {
    locale: "en_US",
    url: "/v7/en",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function V7EnPage() {
  return <GroupPage locale="en" />;
}
