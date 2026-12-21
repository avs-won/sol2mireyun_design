import type { Metadata } from "next";
import FinancePage from "@/drafts/v7/biz/pages/FinancePage";

export const metadata: Metadata = {
  title: { absolute: "IP finance | SOL2 MIREYUN" },
  description: "Policy loans and guarantees, government grants, IP-backed loans, investment and transfer-linked funding.",
};

export default function BizFinanceEnPage() {
  return <FinancePage locale="en" />;
}
