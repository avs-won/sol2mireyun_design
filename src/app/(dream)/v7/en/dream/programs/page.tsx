import type { Metadata } from "next";
import ProgramsPage from "@/drafts/v7/dream/pages/ProgramsPage";

export const metadata: Metadata = {
  title: { absolute: "Programmes | Growing Dreams Association" },
  description:
    "Arts and career programmes for young people, vulnerable communities, companies and parents, our theatre work, and community activities.",
};

export default function DreamProgramsEnPage() {
  return <ProgramsPage locale="en" />;
}
