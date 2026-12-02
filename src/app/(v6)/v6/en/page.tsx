import type { Metadata } from "next";
import GroupPage from "@/drafts/v6/components/GroupPage";

export const metadata: Metadata = {
  title: "Mireyun Group — SOL2 MIREYUN GROUP",
  description:
    "So you shine like the Sun, always beside you like a Shadow. Official gateway of Mireyun Group uniting IP protection, commercialization, IP finance, and social impact.",
};

export default function V6EnPage() {
  return <GroupPage locale="en" />;
}
