import type { Metadata } from "next";
import AboutPage from "@/drafts/v7/dream/pages/AboutPage";

export const metadata: Metadata = {
  title: { absolute: "About | Growing Dreams Association" },
  description: "Greeting, overview, history, organisation and location of Growing Dreams Association.",
};

export default function DreamAboutEnPage() {
  return <AboutPage locale="en" />;
}
