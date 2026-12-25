import React from "react";
import { DivisionView } from "@/components/DivisionView";
import { getDivisionBySlug } from "@/lib/content";

export const metadata = {
  title: "KIJARA Technology — Education & Workshops",
  description:
    "KIJARA Technology (@kijara.technology): upcoming education initiatives, workshops, and skill development programs.",
};

export default function TechnologyPage() {
  return <DivisionView division={getDivisionBySlug("technology")} />;
}
