import type { Metadata } from "next";
import ProgramsPage from "@/drafts/v7/dream/pages/ProgramsPage";

export const metadata: Metadata = {
  title: "주요사업",
  description: "청소년·취약계층·기업·학부모 대상 사업과 공연·연극 사업, 문화예술교육.",
};

export default function DreamProgramsKoPage() {
  return <ProgramsPage locale="ko" />;
}
