import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Water Infrastructure Grants & Funding",
  description:
    "GMA's water practice helps utilities, water districts and irrigation systems plan for funding after IIJA. Download the playbook on SRF, WIFIA and earmarks.",
};

export default function WaterInfrastructureLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
