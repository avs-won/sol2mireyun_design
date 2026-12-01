import type { Metadata } from "next";
import AffiliatePage from "@/drafts/v5/components/AffiliatePage";

export const metadata: Metadata = {
  title: "㈜솔투미래연 — SOL2 MIREYUN GROUP",
};

export default function V5BizKoPage() {
  return <AffiliatePage slug="biz" locale="ko" />;
}
