import React from "react";
import { DivisionView } from "@/components/DivisionView";
import { getDivisionBySlug } from "@/lib/content";

export const metadata = {
  title: "KIJARA Tech Services — Products, Agency & Digital Marketing",
  description:
    "KIJARA Tech Services (@kijara.techservices): upcoming web & software development, branding, digital marketing, and digital products.",
};

export default function TechServicesPage() {
  return <DivisionView division={getDivisionBySlug("tech-services")} />;
}
