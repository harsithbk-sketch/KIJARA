import React from "react";
import { DivisionView } from "@/components/DivisionView";
import { getDivisionBySlug } from "@/lib/content";

export const metadata = {
  title: "KIJARA Experiences — Events & Curated Trips",
  description:
    "KIJARA Experiences (@kijara.experiences): upcoming community events, gatherings, and curated travel experiences.",
};

export default function ExperiencesPage() {
  return <DivisionView division={getDivisionBySlug("experiences")} />;
}
