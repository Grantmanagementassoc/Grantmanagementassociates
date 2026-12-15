import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Manufacturing & Critical Materials Capital Playbook",
  description:
    "Download GMA's 150-page Critical Materials Capital Playbook: federal grants, DOE/OSC direct loans, DoD equity, price floors, and supply-chain readiness for U.S. manufacturers.",
  alternates: {
    canonical: "https://www.grantmanagementassoc.com/industries/manufacturing",
  },
};

export default function ManufacturingLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
