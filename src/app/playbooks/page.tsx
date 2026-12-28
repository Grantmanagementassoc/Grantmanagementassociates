import type { Metadata } from "next";
import { Section, Eyebrow, Breadcrumbs, BackgroundGrid } from "@/components/site/ui";
import { PlaybookCards } from "@/components/site/playbook-cards";

export const metadata: Metadata = {
  title: "Funding Playbooks",
  description:
    "GMA's in-depth funding playbooks for defense and technology, critical materials and manufacturing, and water infrastructure.",
  alternates: { canonical: "https://www.grantmanagementassoc.com/playbooks" },
};

export default function PlaybooksPage() {
  return (
    <>
      <section className="relative pt-32 pb-8 md:pt-40 md:pb-12 overflow-hidden noise">
        <BackgroundGrid />
        <div className="relative mx-auto max-w-[1600px] px-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Playbooks" }]} />
          <div className="max-w-3xl">
            <Eyebrow>Funding guides</Eyebrow>
            <h1 className="mt-6 text-5xl md:text-7xl font-semibold text-foreground leading-[0.98]">Playbooks</h1>
            <p className="mt-8 text-lg md:text-xl text-muted leading-relaxed">
              In-depth guides from GMA&apos;s practice teams on how to plan, sequence and win funding in your sector.
            </p>
          </div>
        </div>
      </section>
      <Section className="!pt-8">
        <PlaybookCards />
      </Section>
    </>
  );
}
