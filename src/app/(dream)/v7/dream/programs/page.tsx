import type { Metadata } from "next";
import ProgramsPage from "@/drafts/v7/dream/pages/ProgramsPage";

export const metadata: Metadata = {
  title: "사업 안내",
  description: "청소년 · 취약계층 · 기업 · 학부모 대상 사업과 대표 프로그램, 문화예술교육 · 지역 활동.",
};

export default function DreamProgramsKoPage() {
  return <ProgramsPage locale="ko" />;
}
