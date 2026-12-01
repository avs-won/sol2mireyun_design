import type { Metadata } from "next";
import AffiliatePage from "@/drafts/v5/components/AffiliatePage";

export const metadata: Metadata = {
  title: "국제특허법률사무소 미래연 — SOL2 MIREYUN GROUP",
};

export default function V5IpKoPage() {
  return <AffiliatePage slug="ip" locale="ko" />;
}
