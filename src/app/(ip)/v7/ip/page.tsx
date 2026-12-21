import type { Metadata } from "next";
import HomePage from "@/drafts/v7/ip/pages/HomePage";

export const metadata: Metadata = {
  title: { absolute: "국제특허법률사무소 미래연" },
  description: "특허·실용신안·상표·디자인 출원과 심사 대응, 심판·분쟁, 선행기술조사를 수행하는 국제특허법률사무소 미래연",
};

export default function IpHomeKoPage() {
  return <HomePage locale="ko" />;
}
