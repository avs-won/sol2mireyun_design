import type { Metadata } from "next";
import ContactPage from "@/drafts/v7/biz/pages/ContactPage";

export const metadata: Metadata = {
  title: { absolute: "Support | SOL2 MIREYUN" },
  description: "Contact form, consulting process, FAQ and company check.",
};

export default function BizContactEnPage() {
  return <ContactPage locale="en" />;
}
