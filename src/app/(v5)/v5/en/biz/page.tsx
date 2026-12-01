import type { Metadata } from "next";
import AffiliatePage from "@/drafts/v5/components/AffiliatePage";

export const metadata: Metadata = {
  title: "Sol2 Mireyun Co., Ltd. — SOL2 MIREYUN GROUP",
};

export default function V5BizEnPage() {
  return <AffiliatePage slug="biz" locale="en" />;
}
