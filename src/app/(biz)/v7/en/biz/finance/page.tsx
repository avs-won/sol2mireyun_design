import type { Metadata } from "next";
import FinancePage from "@/drafts/v7/biz/pages/FinancePage";

export const metadata: Metadata = {
  title: { absolute: "IP finance | SOL2 MIREYUN" },
  description: "Compare five types of funding and see the technology transfer funding roadmap.",
};

export default function BizFinanceEnPage() {
  return <FinancePage locale="en" />;
}
