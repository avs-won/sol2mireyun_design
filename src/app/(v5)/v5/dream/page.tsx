import type { Metadata } from "next";
import AffiliatePage from "@/drafts/v5/components/AffiliatePage";

export const metadata: Metadata = {
  title: "사단법인 꿈을 키우는 세상 — SOL2 MIREYUN GROUP",
};

export default function V5DreamKoPage() {
  return <AffiliatePage slug="dream" locale="ko" />;
}
