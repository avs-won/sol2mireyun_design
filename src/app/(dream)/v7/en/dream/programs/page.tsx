import type { Metadata } from "next";
import ProgramsPage from "@/drafts/v7/dream/pages/ProgramsPage";

export const metadata: Metadata = {
  title: { absolute: "Programmes | Growing Dreams Association" },
  description:
    "Programmes for youth, vulnerable communities, companies and parents, plus signature and community work.",
};

export default function DreamProgramsEnPage() {
  return <ProgramsPage locale="en" />;
}
