import type { Metadata } from "next";
import BusinessPortalStub from "@/drafts/v6/components/BusinessPortalStub";

export const metadata: Metadata = {
  title: "Sol2 Mireyun Co., Ltd. — Brand Portal",
  description: "Dedicated brand site portal for Sol2 Mireyun Co., Ltd.",
};

export default function V6BizEnPage() {
  return <BusinessPortalStub slug="biz" locale="en" />;
}
