"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FileText, BarChart3, ShieldCheck, Layers } from "lucide-react";

const readinessStages = [
  {
    id: "01",
    title: "Bench & Pilot Validation",
    desc: "Match early process development to SBIR/STTR, ARPA-E, and DOE AMMTO cost-shared awards before committing balance-sheet capital."
  },
  {
    id: "02",
    title: "Qualification & Ofﬁcial Testing",
    desc: "Partner with national labs and defense OEMs to complete material qualification and customer sample testing without stalling cash flow."
  },
  {
    id: "03",
    title: "First Commercial Facility",
    desc: "Structure Title III, IBAS, and DOE grant/loan hybrids with verified non-federal match, offtake agreements, and bankable engineering."
  },
  {
    id: "04",
    title: "Multi-Instrument Capital Stack",
    desc: "Layer Office of Strategic Capital (OSC) loans, DOE LPO credit, equity/warrants, and federal price-floor or offtake backstops."
  },
  {
    id: "05",
    title: "DFARS & Allied Supply Compliance",
    desc: "Document origin across mining, refining, and separation to satisfy Jan. 1, 2027 DFARS 252.225-7052 covered-material sourcing rules."
  }
];

const capitalHighlights = [
  {
    title: "Manufacturing & Grant Track Record",
    metric: "$430M+",
    desc: "Secured by GMA for industrial and manufacturing clients — including a $100M DOE grant and a $160M federal tax credit for Microporous's domestic battery separator capacity."
  },
  {
    title: "Federal Price Floors & Offtake",
    metric: "$110/kg",
    desc: "Benchmark NdPr oxide floor backed alongside 10-year defense/commercial offtake and $550M in blended equity and OSC credit."
  },
  {
    title: "Covered Mineral Markets",
    metric: "60",
    desc: "Rare earths, permanent magnets, lithium, graphite, specialty byproduct metals, and nuclear fuel supply chains mapped end-to-end."
  }
];

export default function ManufacturingPlaybookPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    organization: "",
    email: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [renderedAt] = useState(() => Date.now());

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          organization: formData.organization,
          serviceInterest: "Critical Materials Playbook Download",
          message: "Lead captured from Manufacturing 'The American Critical Path' Critical Materials Playbook download form.",
          _rendered_at: renderedAt,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to submit request. Please check your details and try again.");
      }
      router.push("/industries/manufacturing/thank-you");
    } catch (error) {
      console.error("Error submitting form", error);
      setErrorMsg(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0b1220] text-white">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex flex-col justify-end pb-24 pt-48 md:pt-56 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/generated/34.png"
            alt="U.S. Advanced Manufacturing and Critical Materials"
            fill
            className="object-cover opacity-25 mix-blend-luminosity"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/85 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 w-full">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-6 flex items-center gap-4">
            <span className="w-8 h-[2px] bg-amber-400"></span>
            MANUFACTURING &amp; CRITICAL MATERIALS PLAYBOOK
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tight mb-8 max-w-5xl leading-[0.92]">
            THE AMERICAN<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-cyan-400">
              CRITICAL PATH
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl leading-relaxed mb-12">
            A 150-page capital strategy playbook for U.S. manufacturers, mineral processors, and industrial builders navigating federal grants, direct loans, equity, offtake agreements, and DFARS supply-chain mandates.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6 mb-20">
            <button
              onClick={() => document.getElementById("playbook-form")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold uppercase tracking-wide py-4 px-8 rounded-lg transition-colors text-sm w-full sm:w-auto text-center shadow-lg shadow-amber-400/20"
            >
              Get the Playbook Free →
            </button>
            <div className="text-white/60 text-sm">
              Version 3.0 (2026) · Free 150-page PDF
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">150</div>
              <div className="text-sm text-white/70">Pages of capital stack &amp; procurement intelligence</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">5-Rung</div>
              <div className="text-sm text-white/70">Funding Readiness Ladder from pilot to commercial plant</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">$430M+</div>
              <div className="text-sm text-white/70">GMA manufacturing awards including $160M DOE win</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: EXECUTIVE CONTEXT */}
      <section className="bg-white text-slate-950 py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-3xl mb-16">
            <div className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">The New Capital Architecture</div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
              Washington Now Lends, Invests, Buys, and Sets Price Floors.
            </h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              The largest federal industrial commitments of 2025–2026 were not grants alone—they combined convertible preferred equity, Office of Strategic Capital loans, price floors, and guaranteed offtake. Manufacturers that sequence the right instrument at each stage keep more equity and scale faster.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {capitalHighlights.map((pt) => (
              <div key={pt.title} className="p-8 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="text-3xl font-extrabold text-amber-600 mb-2">{pt.metric}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{pt.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pt.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: 5-RUNG READINESS LADDER */}
      <section className="bg-[#111c33] py-24 border-t border-slate-800">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-3">Methodology</div>
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wide text-white mb-6">
              The 5-Rung Manufacturing Readiness Ladder
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Apply for the capital instrument that matches your project&apos;s technical and commercial maturity today—not the one you hope to reach next year.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {readinessStages.map((stage) => (
              <div key={stage.id} className="bg-slate-900/60 border border-slate-700/60 rounded-xl p-6 flex flex-col justify-between hover:border-amber-400/50 transition-colors">
                <div>
                  <div className="text-xs font-bold text-amber-400 mb-4 tracking-wider">RUNG {stage.id}</div>
                  <h4 className="font-bold text-white text-base mb-3 leading-snug">{stage.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{stage.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT'S INSIDE & FORM */}
      <section id="playbook-form" className="relative py-24 bg-[#0b1220] border-t border-slate-800">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="grid lg:grid-cols-[1fr_480px] gap-16 items-start">
            {/* Left Column */}
            <div>
              <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-3">What&apos;s Inside v3.0</div>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wide text-white mb-10 leading-snug">
                Built for Industrial Operators, Processors, and Investors
              </h2>

              <div className="space-y-8">
                <div className="flex gap-5 items-start">
                  <div className="h-10 w-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0 text-amber-400">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">Building the Federal Capital Stack</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Layer DOE grants, DoW Title III / IBAS, OSC loans, LPO guarantees, equity, and state matching programs without creating a working-capital crunch.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5 items-start">
                  <div className="h-10 w-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0 text-amber-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">DFARS 252.225-7052 &amp; Jan. 2027 Triggers</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Exact sourcing compliance roadmaps covering mining, refining, separation, magnet production, FEOC disclosures, and Section 4872 mitigation plans.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5 items-start">
                  <div className="h-10 w-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0 text-amber-400">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">Segment Playbooks &amp; Company Profiles</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Real-world breakdowns across rare earths, permanent magnets, battery materials, specialty byproduct metals, and domestic nuclear fuel.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5 items-start">
                  <div className="h-10 w-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0 text-amber-400">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">Project vs. Company Readiness Scorecard</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Includes Appendix B self-scoring rubrics, bankability checklists, and reviewer evaluation criteria at every funding rung.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Lead Form */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10 sticky top-32 text-slate-900 border border-slate-100">
              <div className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">Free Download</div>
              <h3 className="text-2xl font-bold uppercase tracking-wide text-slate-900 mb-2">
                Get the Playbook
              </h3>
              <p className="text-slate-600 mb-8 text-sm leading-relaxed">
                Enter your details for immediate access to the full 150-page PDF (v3.0, 2026).
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full name</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Jane Doe"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Company / Organization</label>
                  <input
                    type="text"
                    name="organization"
                    placeholder="Acme Advanced Materials"
                    required
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Work email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="jane@acmematerials.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#0f2142] hover:bg-[#1a325a] text-white font-bold py-3.5 px-4 rounded-lg transition-colors shadow-lg shadow-[#0f2142]/20 disabled:opacity-50 text-sm uppercase tracking-wide"
                  >
                    {isSubmitting ? "Accessing..." : "Download Playbook (PDF)"}
                  </button>
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed text-center">
                  By downloading, you agree to receive occasional updates from GMA&apos;s Manufacturing &amp; Critical Materials practice. Unsubscribe anytime.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
