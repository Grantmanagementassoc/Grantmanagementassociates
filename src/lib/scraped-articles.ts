export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  bodyText?: string;
  category: string;
  image?: string;
  date?: string;
  author?: string;
  linkedinUrl?: string;
};

export const categories: string[] = [
  "Agriculture & Food",
  "Community & Municipal Infrastructure",
  "Defense & National Security",
  "Economic Development & Business Growth",
  "Emergency Management, Disaster Resilience & Wildfire",
  "Energy, Clean Technology & Critical Minerals",
  "Environmental & Climate Finance",
  "Federal Grants, Funding & Policy",
  "General",
  "General / Grant Management",
  "Housing & Community Development",
  "Public Safety & Cybersecurity",
  "Transportation & Transit",
  "Water & Environmental Infrastructure"
];

export const articles: Article[] = [
  {
    "slug": "winning-the-award-is-half-the-work-kristin-cooper",
    "image": "/images/blog/winning-the-award-is-half-the-work-kristin-cooper.png",
    "title": "Winning the Award Is Half the Work",
    "category": "LinkedIn Article",
    "date": "2026-11-10",
    "author": "Kristin Cooper",
    "excerpt": "After the cliff, more water dollars come straight from federal agencies, with more obligations and more risk. Here's how to keep what you win."
  },
  {
    "slug": "part-3-year-three-becoming-major-defense-supplier-kristin-cooper-bheic",
    "image": "/images/blog/part-3-year-three-becoming-major-defense-supplier-kristin-cooper-bheic.jpg",
    "title": "Part 3: Year Three — Becoming a Major Defense Supplier",
    "category": "LinkedIn Article",
    "date": "2026-10-21",
    "author": "Kristin Cooper",
    "excerpt": "In defense procurement, manufacturing capability is part of the core product, not a downstream operational detail. By Year Three, the evaluation shifts to industrial scale, throughput, and supply chain security...",
    "linkedinUrl": "https://www.linkedin.com/pulse/part-3-year-three-becoming-major-defense-supplier-kristin-cooper-bheic"
  },
  {
    "slug": "part-2-year-two-converting-relationships-programs-kristin-cooper-xvajc",
    "image": "/images/blog/part-2-year-two-converting-relationships-programs-kristin-cooper-xvajc.jpg",
    "title": "Part 2: Year Two — Converting Relationships Into Programs",
    "category": "LinkedIn Article",
    "date": "2026-10-16",
    "author": "Kristin Cooper",
    "excerpt": "For enduring program funding, PPBE/POM alignment is usually central—but bridge funding, reprogramming, production OTs and Phase III awards can sometimes help cross the Valley of Death...",
    "linkedinUrl": "https://www.linkedin.com/pulse/part-2-year-two-converting-relationships-programs-kristin-cooper-xvajc"
  },
  {
    "slug": "what-feds-october-outlook-means-federally-funded-projects-cooper-wezlc",
    "image": "/images/blog/what-feds-october-outlook-means-federally-funded-projects-cooper-wezlc.jpg",
    "title": "What the Fed's October Outlook Means for Federally Funded Infrastructure Projects",
    "category": "LinkedIn Article",
    "date": "2026-10-15",
    "author": "Kristin Cooper",
    "excerpt": "The San Francisco Fed's October 15 FedViews reports prices for information processing equipment rose 13% over the past year—the highest since the 1960s. Here is what it means for infrastructure pipelines...",
    "linkedinUrl": "https://www.linkedin.com/pulse/what-feds-october-outlook-means-federally-funded-projects-cooper-wezlc"
  },
  {
    "slug": "funding-pulse-follow-money-through-permitting-deal-nuclear-cooper-ueltc",
    "image": "/images/blog/funding-pulse-follow-money-through-permitting-deal-nuclear-cooper-ueltc.jpg",
    "title": "Funding Pulse: Follow the Money Through the Permitting Deal, the Nuclear Loans, and the Court",
    "category": "LinkedIn Article",
    "date": "2026-10-05",
    "author": "Kristin Cooper",
    "excerpt": "Federal energy money is moving through loan authority and bilateral investment frameworks faster than through competitive grants, and this week shows where capital is deploying...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-pulse-follow-money-through-permitting-deal-nuclear-cooper-ueltc"
  },
  {
    "slug": "meeting-went-great-why-still-program-kristin-cooper-qy7lc",
    "image": "/images/blog/meeting-went-great-why-still-program-kristin-cooper-qy7lc.jpg",
    "title": "The Meeting Went Great. Why Is There Still No Program? (Part 1 of 6)",
    "category": "LinkedIn Article",
    "date": "2026-10-01",
    "author": "Kristin Cooper",
    "excerpt": "Part 1 of 6 | Lessons from GMA's Building a Defense Industrial Powerhouse playbook. A defense-tech startup closes a strong Series B, the demo works, but why is there still no program?...",
    "linkedinUrl": "https://www.linkedin.com/pulse/meeting-went-great-why-still-program-kristin-cooper-qy7lc"
  },
  {
    "slug": "funding-pulse-weekly-grant-policy-outlook-week-september-cooper-66thc",
    "image": "/images/blog/funding-pulse-weekly-grant-policy-outlook-week-september-cooper-66thc.jpg",
    "title": "Funding Pulse: Weekly Grant & Policy Outlook (Week of September 28, 2026)",
    "category": "LinkedIn Article",
    "date": "2026-09-28",
    "author": "Kristin Cooper",
    "excerpt": "The federal funding calendar just compressed into a single date: government operations are running on a continuing resolution at FY2026 levels that expires December 11...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-pulse-weekly-grant-policy-outlook-week-september-cooper-66thc"
  },
  {
    "slug": "congress-funded-125-disaster-projects-were-grants-new-kristin-cooper-uuuof",
    "image": "/images/blog/congress-funded-125-disaster-projects-were-grants-new-kristin-cooper-uuuof.jpg",
    "title": "Congress Funded 125 Disaster Projects. These Projects Were Not Grants. THE NEW GAME.",
    "category": "LinkedIn Article",
    "date": "2026-09-21",
    "author": "Kristin Cooper",
    "excerpt": "In June, FEMA published a list of 125 disaster mitigation projects that Congress funded by name through the FY2026 appropriations bill totaling $189.7M. Here is how direct project funding works...",
    "linkedinUrl": "https://www.linkedin.com/pulse/congress-funded-125-disaster-projects-were-grants-new-kristin-cooper-uuuof"
  },
  {
    "slug": "funding-pulse-weekly-grant-policy-outlook-week-september-cooper-pnp0f",
    "image": "/images/blog/funding-pulse-weekly-grant-policy-outlook-week-september-cooper-pnp0f.jpg",
    "title": "Funding Pulse: Weekly Grant & Policy Outlook (Week of September 21, 2026)",
    "category": "LinkedIn Article",
    "date": "2026-09-21",
    "author": "Kristin Cooper",
    "excerpt": "Updated to include reporting on proposed White House oversight of NIH grants. The White House is reportedly drafting an executive order regarding outside committee authority to veto NIH grants...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-pulse-weekly-grant-policy-outlook-week-september-cooper-pnp0f"
  },
  {
    "slug": "funding-pulse-weekly-grant-policy-outlook-week-september-cooper-vtjuc",
    "image": "https://media.licdn.com/mediaD5612AQERtqbE6JiAXA",
    "title": "Funding Pulse: Weekly Grant & Policy Outlook\nWeek of September 15, 2026 | Start of Fall Outlook Edition",
    "category": "LinkedIn Article",
    "date": "2026-09-16",
    "author": "GMA Team",
    "excerpt": "The bottom line for executives The federal grantmaking machine is running on a Continuing Resolution through December 11, 2026 , and that single fact..."
  },
  {
    "slug": "announcing-defense-industrial-powerhouse-playbook-gma-kristin-cooper-zr05c",
    "image": "https://media.licdn.com/mediaD5612AQHh21tbXPIXUQ",
    "title": "Announcing: The Defense Industrial Powerhouse Playbook\nGMA DEFENSE & TECH PRACTICE",
    "category": "LinkedIn Article",
    "date": "2026-09-01",
    "author": "GMA Team",
    "excerpt": "&nbsp; The Defense Industrial Powerhouse — a playbook for founders, prepared by GMA's Defense &amp; Technology Practice in conjunction with BlackMoun..."
  },
  {
    "slug": "funding-pulse-weekly-grant-policy-outlook-kristin-cooper-yowmc",
    "image": "https://media.licdn.com/mediaD5612AQEucCYY0tDenQ",
    "title": "Funding Pulse: Weekly Grant & Policy Outlook",
    "category": "LinkedIn Article",
    "date": "2026-08-31",
    "author": "GMA Team",
    "excerpt": "Week of September 1, 2026 | Grant Management Associates The Compressed Q4 and What It Means for Your Funding Pipeline Congress returns this week to o..."
  },
  {
    "slug": "congress-just-authorized-rural-housing-pipeline-decide-kristin-cooper-dukfc",
    "image": "https://media.licdn.com/mediaD5612AQFpIQcIdJlB_w",
    "title": "Congress Just Authorized a Rural Housing Pipeline. Appropriators Decide Whether It Fills.",
    "category": "General",
    "date": "2026-08-18",
    "author": "GMA Team",
    "excerpt": "Nine months of quiet work will separate the communities that get funded from the ones that read about it. On July 11, the 21st Century ROAD to Housin..."
  },
  {
    "slug": "weekly-funding-digest-aug-17-21-2026",
    "image": "/images/blog/yocha-dehe-wintun-nations-investment-madison-blueprint-kristin-cooper-q3kyc.jpg",
    "title": "GMA Weekly Funding Digest | Week of August 17–21, 2026",
    "category": "Federal Grants, Funding & Policy",
    "date": "2026-08-17",
    "author": "GMA Team",
    "excerpt": "Weekly Funding Intelligence Digest - Vertical Send Playbook. Funding opportunities and deadlines across clean energy, wildfire resilience, tribal, and environmental programs."
  },
  {
    "slug": "twenty-projects-fifty-two-million-dollars-scoring-rubric-cooper-ehn5c",
    "image": "/images/blog/twenty-projects-fifty-two-million-dollars-scoring-rubric-cooper-ehn5c.jpg",
    "title": "Twenty Projects, Fifty-Two Million Dollars, and a Scoring Rubric Hiding in Plain Sight\n\nDOE just published what a winning industrial application looks",
    "category": "General / Grant Management",
    "date": "2026-08-10",
    "author": "GMA Team",
    "excerpt": "On May 7, the Department of Energy's Office of Critical Minerals and Energy Innovation announced $52 million for 20 projects across 15 states. The he...",
    "linkedinUrl": "https://www.linkedin.com/pulse/twenty-projects-fifty-two-million-dollars-scoring-rubric-cooper-ehn5c"
  },
  {
    "slug": "fta-no-lo-grant-deciding-right-now-part-4-kristin-cooper-whnme",
    "image": "/images/blog/fta-no-lo-grant-deciding-right-now-part-4-kristin-cooper-whnme.jpg",
    "title": "The FTA No-Lo Grant: Deciding Right Now (Part 4 of 4)",
    "category": "Transportation & Transit",
    "date": "2026-08-07",
    "author": "GMA Team",
    "excerpt": "Everything so far has been about other agencies. This part is about the decision sitting on your desk. Investing Now for Your Better Tomorrow Every a...",
    "linkedinUrl": "https://www.linkedin.com/pulse/fta-no-lo-grant-deciding-right-now-part-4-kristin-cooper-whnme"
  },
  {
    "slug": "two-cities-choices-what-happens-when-you-take-money-kristin-cooper-j2yue",
    "image": "https://media.licdn.com/mediaD4E12AQGcoo4qOXm31Q",
    "title": "Two Cities, Two Choices: What Happens When You Take the Money",
    "category": "Community & Municipal Infrastructure",
    "date": "2026-08-06",
    "author": "GMA Team",
    "excerpt": "— and What Happens When You Don't Part 3 of 4 One city spent $32 million and came away with a cleaner fleet, lower maintenance costs, and riders who...",
    "linkedinUrl": "https://www.linkedin.com/pulse/two-cities-choices-what-happens-when-you-take-money-kristin-cooper-j2yue"
  },
  {
    "slug": "part-2-whats-actually-your-community-kristin-cooper-aekzf",
    "image": "/images/blog/part-2-whats-actually-your-community-kristin-cooper-aekzf.jpg",
    "title": "Part 2: What’s Actually In It For Your Community?",
    "category": "General / Grant Management",
    "date": "2026-08-05",
    "author": "GMA Team",
    "excerpt": "Part 1 answered why the FTA’s Low or No Emission (Low-No) Vehicle Program exists under 49 U.S.C. 5339(c). Now for the part that matters most: what ac...",
    "linkedinUrl": "https://www.linkedin.com/pulse/part-2-whats-actually-your-community-kristin-cooper-aekzf"
  },
  {
    "slug": "125-trillion-trench-why-next-infrastructure-fortunes-wont-cooper-yfvnf",
    "image": "/images/blog/125-trillion-trench-why-next-infrastructure-fortunes-wont-cooper-yfvnf.jpg",
    "title": "The $1.25 Trillion Trench: Why the Next Infrastructure Fortunes Won't Come From Highways",
    "category": "Transportation & Transit",
    "date": "2026-08-05",
    "author": "GMA Team",
    "excerpt": "America's largest infrastructure market has almost no competition for it. It's a plumbing bill nobody wants to read. EPA says wastewater and stormwat...",
    "linkedinUrl": "https://www.linkedin.com/pulse/125-trillion-trench-why-next-infrastructure-fortunes-wont-cooper-yfvnf"
  },
  {
    "slug": "defense-supply-chain-order-grant-applicants-cannot-ignore-cooper-adnff",
    "image": "/images/blog/defense-supply-chain-order-grant-applicants-cannot-ignore-cooper-adnff.jpg",
    "title": "The Defense Supply-Chain Order Grant Applicants Cannot Ignore",
    "category": "Defense & National Security",
    "date": "2026-08-05",
    "author": "GMA Team",
    "excerpt": "The Defense Supply-Chain Order Grant Applicants Cannot Afford to Ignore The new defense supply-chain executive order is written as an acquisition dir...",
    "linkedinUrl": "https://www.linkedin.com/pulse/defense-supply-chain-order-grant-applicants-cannot-ignore-cooper-adnff"
  },
  {
    "slug": "bus-you-dont-think-until-its-better-part-1-4-kristin-cooper-vhhqf",
    "image": "/images/blog/bus-you-dont-think-until-its-better-part-1-4-kristin-cooper-vhhqf.jpg",
    "title": "The Bus You Don't Think About: Until It's Better (Part 1 of 4)",
    "category": "Transportation & Transit",
    "date": "2026-08-04",
    "author": "GMA Team",
    "excerpt": "That Old Bus Stinks Maybe it was this morning's commute, a ride to a doctor’s appointment, or your kid’s field trip—packed, loud, and smelling faintl...",
    "linkedinUrl": "https://www.linkedin.com/pulse/bus-you-dont-think-until-its-better-part-1-4-kristin-cooper-vhhqf"
  },
  {
    "slug": "age-autonomous-flight-kristin-cooper-kjwoc",
    "image": "/images/blog/age-autonomous-flight-kristin-cooper-kjwoc.jpg",
    "title": "The Age of Autonomous Flight",
    "category": "Defense & National Security",
    "date": "2026-07-31",
    "author": "GMA Team",
    "excerpt": "The Winners Won't Be the Ones With the Best Drone This is a companion piece to “$61B: The Lesson Every Defense Tech Giant Started With — a Grant” , G...",
    "linkedinUrl": "https://www.linkedin.com/pulse/age-autonomous-flight-kristin-cooper-kjwoc"
  },
  {
    "slug": "next-wave-transmission-funding-being-shaped-now-kristin-cooper-u3lzc",
    "image": "/images/blog/next-wave-transmission-funding-being-shaped-now-kristin-cooper-u3lzc.jpg",
    "title": "The Next Wave of Transmission Funding Is Being Shaped Now",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2026-07-30",
    "author": "GMA Team",
    "excerpt": "High-voltage transmission lines carrying electricity across a regional grid DOE’s draft 2026 National Transmission Needs Study is not a funding annou...",
    "linkedinUrl": "https://www.linkedin.com/pulse/next-wave-transmission-funding-being-shaped-now-kristin-cooper-u3lzc"
  },
  {
    "slug": "610-million-line-56-days-win-kristin-cooper-ceo-grant-kristin-cooper-q9dvc",
    "image": "/images/blog/610-million-line-56-days-win-kristin-cooper-ceo-grant-kristin-cooper-q9dvc.jpg",
    "title": "$610 Million on the Line — and 56 Days to Win It\n\nBy Kristin Cooper, CEO, Grant Management Associates",
    "category": "Federal Grants, Funding & Policy",
    "date": "2026-07-27",
    "author": "GMA Team",
    "excerpt": "--- Yesterday morning, the Federal Transit Administration dropped the [FY 2026 Notice of Funding Opportunity for Grants for Buses and Bus Facilities...",
    "linkedinUrl": "https://www.linkedin.com/pulse/610-million-line-56-days-win-kristin-cooper-ceo-grant-kristin-cooper-q9dvc"
  },
  {
    "slug": "dont-like-bob-did-look-free-money-from-air-force-kristin-cooper-zobfc",
    "image": "/images/blog/dont-like-bob-did-look-free-money-from-air-force-kristin-cooper-zobfc.jpg",
    "title": "Don’t be like Bob. Bob Did Not Look at Free Money from the Air Force.",
    "category": "Defense & National Security",
    "date": "2026-07-24",
    "author": "GMA Team",
    "excerpt": "The Air Force will match your investors 2-to-1. Most founders have never heard of it. Here’s the tale of two defense-tech founders: Bob and Jill . Bo...",
    "linkedinUrl": "https://www.linkedin.com/pulse/dont-like-bob-did-look-free-money-from-air-force-kristin-cooper-zobfc"
  },
  {
    "slug": "metal-inside-every-semiconductor-you-own-and-we-running-cooper-ze0hc",
    "image": "/images/blog/metal-inside-every-semiconductor-you-own-and-we-running-cooper-ze0hc.jpg",
    "title": "The Metal Inside Every Semiconductor You Own-And We are Running Out",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2026-07-22",
    "author": "GMA Team",
    "excerpt": "(Gallium (Ga, Atomic No. 31) — the critical material behind modern defense electronics. Source: Nata travel / Getty Images) The most vulnerable point...",
    "linkedinUrl": "https://www.linkedin.com/pulse/metal-inside-every-semiconductor-you-own-and-we-running-cooper-ze0hc"
  },
  {
    "slug": "funding-pulse-weekly-grant-policy-outlook-kristin-cooper-xonmc",
    "image": "/images/blog/funding-pulse-weekly-grant-policy-outlook-kristin-cooper-xonmc.jpg",
    "title": "# Funding Pulse: Weekly Grant & Policy Outlook",
    "category": "Federal Grants, Funding & Policy",
    "date": "2026-07-13",
    "author": "GMA Team",
    "excerpt": "Congressional and regulatory moves this week—on nuclear licensing, water infrastructure, disaster readiness, and large-load reliability—are setting t...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-pulse-weekly-grant-policy-outlook-kristin-cooper-cgsjf"
  },
  {
    "slug": "61b-lesson-every-defense-tech-giant-started-grant-kristin-cooper-yi93c",
    "image": "https://media.licdn.com/mediaD5612AQFgA3i6KAbnqg",
    "title": "The $61B Lesson: Every Defense Tech Giant Started With a Government Grant",
    "category": "Defense & National Security",
    "date": "2026-07-13",
    "author": "GMA Team",
    "excerpt": "The best-performing venture asset class of the decade wasn't funded by venture capital first. It was funded by the Pentagon. Anduril is worth $61 bil...",
    "linkedinUrl": "https://www.linkedin.com/posts/kristinccarter_anduril-is-currently-valued-at-61-billion-ugcPost-7482448185240547328-Hwia/"
  },
  {
    "slug": "gma-insight-usda-grant-rule-changes-senate-farm-bill-draft-cooper-lhrpc",
    "image": "/images/blog/gma-insight-usda-grant-rule-changes-senate-farm-bill-draft-cooper-lhrpc.jpg",
    "title": "# GMA Insight: USDA Grant Rule Changes and the Senate Farm Bill Draft Raise the Stakes for Farmers and Rural Organizations",
    "category": "Agriculture & Food",
    "date": "2026-07-02",
    "author": "GMA Team",
    "excerpt": "Farmers and farmer-serving organizations are navigating two overlapping sources of instability: continuing disruption in USDA funding and administrat...",
    "linkedinUrl": "https://www.linkedin.com/pulse/gma-insight-usda-grant-rule-changes-senate-farm-bill-draft-cooper-lhrpc"
  },
  {
    "slug": "funding-pulse-weekly-grant-policy-outlook-kristin-cooper-cgsjf",
    "image": "/images/blog/funding-pulse-weekly-grant-policy-outlook-kristin-cooper-cgsjf.jpg",
    "title": "Funding Pulse: Weekly Grant & Policy Outlook",
    "category": "Federal Grants, Funding & Policy",
    "date": "2026-06-05",
    "author": "GMA Team",
    "excerpt": "The most important funding signal in Washington right now is not a single grant announcement. It is the rapid convergence of grid reliability concern...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-pulse-weekly-grant-policy-outlook-kristin-cooper-cgsjf"
  },
  {
    "slug": "gfo-25-802-qa-analysis-must-read-kristin-cooper-tw2rc",
    "image": "/images/blog/gfo-25-802-qa-analysis-must-read-kristin-cooper-tw2rc.jpg",
    "title": "GFO 25-802 Q&A Analysis  - MUST READ",
    "category": "Federal Grants, Funding & Policy",
    "date": "2026-03-13",
    "author": "GMA Team",
    "excerpt": "What the California Energy Commission’s Latest GFO 25-802 Q&amp;A Really Signals for Bidders The California Energy Commission’s newly released Questi...",
    "linkedinUrl": "https://www.linkedin.com/pulse/gfo-25-802-qa-analysis-must-read-kristin-cooper-tw2rc"
  },
  {
    "slug": "navigating-new-feoc-rules-how-grant-management-helps-clean-cooper-ec2tc",
    "image": "/images/blog/navigating-new-feoc-rules-how-grant-management-helps-clean-cooper-ec2tc.jpg",
    "title": "Navigating New FEOC Rules: How Grant Management Associates Helps Clean Energy Projects Stay Compliant and Win Federal Funding",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2026-02-27",
    "author": "GMA Team",
    "excerpt": "The landscape for clean energy funding in the United States is changing fast—and the new Foreign Entity of Concern (FEOC) rules may be the sharpest t...",
    "linkedinUrl": "https://www.linkedin.com/pulse/navigating-new-feoc-rules-how-grant-management-helps-clean-cooper-ec2tc"
  },
  {
    "slug": "fy2026-energy-water-appropriations-act-unpacked-kristin-cooper-xc0lc",
    "image": "/images/blog/fy2026-energy-water-appropriations-act-unpacked-kristin-cooper-xc0lc.jpg",
    "title": "FY2026 Energy and Water Appropriations Act - UNPACKED",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2026-02-24",
    "author": "GMA Team",
    "excerpt": "The FY2026 Energy and Water Appropriations Act tightens some clean‑energy spending while deliberately preserving and redirecting large pools of capit...",
    "linkedinUrl": "https://www.linkedin.com/pulse/fy2026-energy-water-appropriations-act-unpacked-kristin-cooper-xc0lc"
  },
  {
    "slug": "project-vault-kristin-cooper-7fj7c",
    "image": "/images/blog/project-vault-kristin-cooper-7fj7c.jpg",
    "title": "Project Vault",
    "category": "General / Grant Management",
    "date": "2026-02-19",
    "author": "GMA Team",
    "excerpt": "From Lender to Market Maker: What Project Vault Means for GMA Clients If you run a mining, processing, recycling, data center, AI infrastructure, EV,...",
    "linkedinUrl": "https://www.linkedin.com/pulse/project-vault-kristin-cooper-7fj7c"
  },
  {
    "slug": "from-passthrough-power-player-how-states-can-win-next-kristin-cooper-wdqqc",
    "image": "/images/blog/from-passthrough-power-player-how-states-can-win-next-kristin-cooper-wdqqc.jpg",
    "title": "From Pass‑Through to Power Player: How States Can Win in the Next Era of Federal Financial Assistance",
    "category": "Federal Grants, Funding & Policy",
    "date": "2026-02-12",
    "author": "GMA Team",
    "excerpt": "States are moving into a funding environment where federal dollars are more politicized, less predictable, and more heavily conditioned on performanc...",
    "linkedinUrl": "https://www.linkedin.com/pulse/from-passthrough-power-player-how-states-can-win-next-kristin-cooper-wdqqc"
  },
  {
    "slug": "resilient-funding-uncertain-times-what-weeks-federal-budget-cooper-dhk0c",
    "image": "/images/blog/resilient-funding-uncertain-times-what-weeks-federal-budget-cooper-dhk0c.jpg",
    "title": "Resilient Funding in Uncertain Times: What This Week’s Federal Budget Deal Means for Water, PFAS, and Cybersecurity Grants",
    "category": "Water & Environmental Infrastructure",
    "date": "2026-02-10",
    "author": "GMA Team",
    "excerpt": "What This Week’s Spending Deal Signals for Water, Climate, and Infrastructure Grants Federal funding turbulence is becoming the norm rather than the...",
    "linkedinUrl": "https://www.linkedin.com/pulse/resilient-funding-uncertain-times-what-weeks-federal-budget-cooper-dhk0c"
  },
  {
    "slug": "positioning-californias-next-wave-building-funding-how-kristin-cooper-fcgyc",
    "image": "/images/blog/positioning-californias-next-wave-building-funding-how-kristin-cooper-fcgyc.jpg",
    "title": "Positioning for California’s Next Wave of Building Decarbonization Funding: How Grant Management Associates Can Help You Win",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2026-02-06",
    "author": "GMA Team",
    "excerpt": "California is clearly signaling sustained, large-scale investment in building decarbonization, and there is a window right now for well-prepared appl...",
    "linkedinUrl": "https://www.linkedin.com/pulse/positioning-californias-next-wave-building-funding-how-kristin-cooper-fcgyc"
  },
  {
    "slug": "yocha-dehe-wintun-nations-investment-madison-blueprint-kristin-cooper-q3kyc",
    "image": "/images/blog/yocha-dehe-wintun-nations-investment-madison-blueprint-kristin-cooper-q3kyc.jpg",
    "title": "Yocha Dehe Wintun Nation’s Investment in Madison: A Blueprint for Community-Driven Water Funding Success",
    "category": "Water & Environmental Infrastructure",
    "date": "2026-01-22",
    "author": "GMA Team",
    "excerpt": "The recent $990,000 award from the Yocha Dehe Wintun Nation’s Doyuti T’uhkama grant program to the Madison Community Services District (Madison CSD)...",
    "linkedinUrl": "https://www.linkedin.com/pulse/yocha-dehe-wintun-nations-investment-madison-blueprint-kristin-cooper-q3kyc"
  },
  {
    "slug": "funding-pulse-weekly-grant-policy-outlook-kristin-cooper-mtujc",
    "image": "/images/blog/funding-pulse-weekly-grant-policy-outlook-kristin-cooper-mtujc.jpg",
    "title": "Funding Pulse: Weekly Grant & Policy Outlook",
    "category": "Federal Grants, Funding & Policy",
    "date": "2026-01-13",
    "author": "GMA Team",
    "excerpt": "Welcome to Funding Pulse: Weekly Grant &amp; Policy Outlook—your essential update on the latest federal, state, and industry news impacting funding,...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-pulse-weekly-grant-policy-outlook-kristin-cooper-cgsjf"
  },
  {
    "slug": "defense-funding-surge-2025-2026-kristin-cooper-vtsdc",
    "image": "/images/blog/defense-funding-surge-2025-2026-kristin-cooper-vtsdc.jpg",
    "title": "DEFENSE FUNDING SURGE 2025-2026",
    "category": "Defense & National Security",
    "date": "2026-01-02",
    "author": "GMA Team",
    "excerpt": "Unprecedented Opportunities in DoW Grants, Loans, and Innovation Programs Strategic Advisory from Grant Management Associates |&nbsp; January 2026 Ex...",
    "linkedinUrl": "https://www.linkedin.com/pulse/defense-funding-surge-2025-2026-kristin-cooper-vtsdc"
  },
  {
    "slug": "unpack-republican-fy-2026-energy-water-draft-budget-leaner-cooper-7huwc",
    "image": "/images/blog/unpack-republican-fy-2026-energy-water-draft-budget-leaner-cooper-7huwc.jpg",
    "title": "UNPACK the Republican FY 2026 Energy & Water Draft Budget: Leaner Growth, Strong Infrastructure, and ‘All‑of‑the‑Above’ Energy",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2025-12-05",
    "author": "GMA Team",
    "excerpt": "The Republican Energy and Water draft for FY 2026 (H.R. 4553) holds funding essentially flat overall while reshaping priorities toward conventional e...",
    "linkedinUrl": "https://www.linkedin.com/pulse/unpack-republican-fy-2026-energy-water-draft-budget-leaner-cooper-7huwc"
  },
  {
    "slug": "critical-minerals-supply-chain-risks-longer-what-latest-cooper-y2khc",
    "image": "/images/blog/critical-minerals-supply-chain-risks-longer-what-latest-cooper-y2khc.jpg",
    "title": "Critical Minerals Supply Chain Risks Are No Longer Theoretical — What the Latest IEA Outlook Means for U.S. Companies in 2025 and Beyond",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2025-12-01",
    "author": "GMA Team",
    "excerpt": "An Advisory for Grant Management Associates Clients The clean-energy transition is accelerating at unprecedented speed, but so is the volatility that...",
    "linkedinUrl": "https://www.linkedin.com/pulse/critical-minerals-supply-chain-risks-longer-what-latest-cooper-y2khc"
  },
  {
    "slug": "funding-pulse-what-weeks-energy-agenda-means-future-dec-cooper-j9cbc",
    "image": "/images/blog/funding-pulse-what-weeks-energy-agenda-means-future-dec-cooper-j9cbc.jpg",
    "title": "Funding Pulse: What This Week’s Energy Agenda Means for Future Funding  Dec 1, 2025",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2025-12-01",
    "author": "GMA Team",
    "excerpt": "This week’s energy and policy schedule is packed with signals about where federal and market priorities are headed—and how Grant Management Associate...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-pulse-what-weeks-energy-agenda-means-future-dec-cooper-j9cbc"
  },
  {
    "slug": "defense-today-kristin-cooper-06a7c",
    "image": "/images/blog/defense-today-kristin-cooper-06a7c.jpg",
    "title": "Defense Today",
    "category": "Defense & National Security",
    "date": "2025-11-24",
    "author": "GMA Team",
    "excerpt": "The ongoing developments within the Department of War—highlighted in recent Defense One briefings—signal a pivotal shift in U.S. defense posture, spe...",
    "linkedinUrl": "https://www.linkedin.com/pulse/defense-today-kristin-cooper-06a7c"
  },
  {
    "slug": "funding-pulse-weekly-grant-policy-outlook-monday-november-cooper-o9fhc",
    "image": "/images/blog/funding-pulse-weekly-grant-policy-outlook-monday-november-cooper-o9fhc.jpg",
    "title": "Funding Pulse: Weekly Grant & Policy Outlook\nMonday, November 24, 2025",
    "category": "Federal Grants, Funding & Policy",
    "date": "2025-11-24",
    "author": "GMA Team",
    "excerpt": "Federal Grant Activity Shifts After Government Reopening Following the reopening of the federal government after the longest shutdown in U.S. history...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-pulse-weekly-grant-policy-outlook-kristin-cooper-cgsjf"
  },
  {
    "slug": "funding-pulse-weekly-grant-policy-outlook-kristin-cooper-zx2ic",
    "image": "/images/blog/funding-pulse-weekly-grant-policy-outlook-kristin-cooper-zx2ic.jpg",
    "title": "Funding Pulse: Weekly Grant & Policy Outlook",
    "category": "Federal Grants, Funding & Policy",
    "date": "2025-11-17",
    "author": "GMA Team",
    "excerpt": "Title: Funding Pulse: Weekly Grant &amp; Policy Outlook Welcome to Funding Pulse: Weekly Grant &amp; Policy Outlook—your essential intelligence on po...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-pulse-weekly-grant-policy-outlook-kristin-cooper-cgsjf"
  },
  {
    "slug": "beyond-disruption-how-chinas-new-mineral-export-controls-cooper-wbctc",
    "image": "/images/blog/beyond-disruption-how-chinas-new-mineral-export-controls-cooper-wbctc.jpg",
    "title": "Beyond Disruption: How China’s New Mineral Export Controls Are Reshaping Global Strategy",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2025-10-20",
    "author": "GMA Team",
    "excerpt": "China’s new export controls on critical minerals represent more than a policy adjustment—they signal a decisive shift in the global competition for i...",
    "linkedinUrl": "https://www.linkedin.com/pulse/beyond-disruption-how-chinas-new-mineral-export-controls-cooper-wbctc"
  },
  {
    "slug": "key-shifts-federal-california-housing-policy-funding-reform-cooper-amxwc",
    "image": "https://media.licdn.com/mediaD5612AQE4N1pG_9vNVw",
    "title": "Key Shifts in Federal and California Housing Policy: Funding, Reform, and Opportunity (August 2025)",
    "category": "General",
    "date": "2025-08-18",
    "author": "GMA Team",
    "excerpt": "The landscape for affordable housing policy and funding in the United States is evolving rapidly as Congress and state leaders wrangle over budgets,..."
  },
  {
    "slug": "us-army-futures-command-ai-integration-center-broad-agency-cooper-vca8c",
    "image": "/images/blog/us-army-futures-command-ai-integration-center-broad-agency-cooper-vca8c.jpg",
    "title": "U.S. Army Futures Command AI Integration Center Broad Agency Announcement: Expanding the Frontier of Military AI Research (2024–2029)",
    "category": "Defense & National Security",
    "date": "2025-08-18",
    "author": "GMA Team",
    "excerpt": "Overview The U.S. Army Futures Command’s Artificial Intelligence Integration Center (AI2C), working with the Army Contracting Command at Rock Island,...",
    "linkedinUrl": "https://www.linkedin.com/pulse/us-army-futures-command-ai-integration-center-broad-agency-cooper-vca8c"
  },
  {
    "slug": "californias-cerri-program-funding-grid-reliability-community-cooper-7id5c",
    "image": "/images/blog/californias-cerri-program-funding-grid-reliability-community-cooper-7id5c.jpg",
    "title": "California’s CERRI Program: Funding Grid Reliability and Community Resilience",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2025-08-01",
    "author": "GMA Team",
    "excerpt": "(GFO-23-312r2 – Round 2 Community Energy Reliability and Resilience Investment Program) The California Energy Commission’s Community Energy Reliabili...",
    "linkedinUrl": "https://www.linkedin.com/pulse/californias-cerri-program-funding-grid-reliability-community-cooper-7id5c"
  },
  {
    "slug": "seizing-techconnects-8b-critical-technology-challenge-kristin-cooper-egire",
    "image": "/images/blog/seizing-techconnects-8b-critical-technology-challenge-kristin-cooper-egire.jpg",
    "title": "Seizing TechConnect’s $8B+ Critical Technology Challenge: How Grant Management Associates Delivers Winning Proposals",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2025-07-30",
    "author": "GMA Team",
    "excerpt": "The TechConnect Critical Technology Challenge 2026 has unveiled the U.S.’s most ambitious funding landscape, channeling over $8 billion towards innov...",
    "linkedinUrl": "https://www.linkedin.com/pulse/seizing-techconnects-8b-critical-technology-challenge-kristin-cooper-egire"
  },
  {
    "slug": "funding-opportunities-community-infrastructure-kristin-cooper-cpzrc",
    "image": "/images/blog/funding-opportunities-community-infrastructure-kristin-cooper-cpzrc.jpg",
    "title": "Funding Opportunities for Community Infrastructure & Development",
    "category": "Community & Municipal Infrastructure",
    "date": "2025-07-24",
    "author": "GMA Team",
    "excerpt": "From the Desk of Kristin Cooper, CEO, Grant Management Associates As CEO of Grant Management Associates, I am privileged to work alongside communitie...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-opportunities-community-infrastructure-kristin-cooper-cpzrc"
  },
  {
    "slug": "unlocking-growth-everything-you-need-know-california-competes-cooper-xemgc",
    "image": "/images/blog/unlocking-growth-everything-you-need-know-california-competes-cooper-xemgc.jpg",
    "title": "Unlocking Growth: Everything You Need to Know About the California Competes Tax Credit",
    "category": "Economic Development & Business Growth",
    "date": "2025-07-16",
    "author": "GMA Team",
    "excerpt": "By Grant Management Associates California businesses have a powerful catalyst for job creation and expansion—the California Competes Tax Credit (CCTC...",
    "linkedinUrl": "https://www.linkedin.com/pulse/unlocking-growth-everything-you-need-know-california-competes-cooper-xemgc"
  },
  {
    "slug": "farm-security-national-new-era-us-agriculture-funding-kristin-cooper-a6j0c",
    "image": "https://media.licdn.com/mediaD5612AQFpa5ymJ_0Hig",
    "title": "Farm Security is National Security: A New Era for U.S. Agriculture and Funding",
    "category": "Agriculture & Food",
    "date": "2025-07-08",
    "author": "GMA Team",
    "excerpt": "Introduction The \"Farm Security is National Security\" initiative, launched in July 2025, marks a transformative moment for American agriculture. Spea...",
    "linkedinUrl": "https://www.linkedin.com/pulse/agriculture-food-system-funding-kristin-cooper-carter"
  },
  {
    "slug": "rfp-out-your-team-missing-action-now-what-kristin-cooper-w8slc",
    "image": "/images/blog/rfp-out-your-team-missing-action-now-what-kristin-cooper-w8slc.jpg",
    "title": "The RFP Is Out and Your Team Is Missing In Action. Now What?",
    "category": "Federal Grants, Funding & Policy",
    "date": "2025-07-08",
    "author": "GMA Team",
    "excerpt": "Grant Writing in the Era of Trump’s New Budget Every grant team knows the feeling: the RFP drops, excitement is high, and then… silence. Suddenly, ke...",
    "linkedinUrl": "https://www.linkedin.com/pulse/rfp-out-your-team-missing-action-now-what-kristin-cooper-w8slc"
  },
  {
    "slug": "funding-release-department-interior-kristin-cooper-djw2c",
    "image": "/images/blog/funding-release-department-interior-kristin-cooper-djw2c.jpg",
    "title": "Funding Release - Department of the Interior",
    "category": "Federal Grants, Funding & Policy",
    "date": "2025-06-27",
    "author": "GMA Team",
    "excerpt": "QUICK TURNAROUND - Due July 23, 2025 FY 2025 Bureau of Land Management Aquatic Resource Management WHAT DOES IT FUND?&nbsp; The purpose of this progr...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-release-department-interior-kristin-cooper-djw2c"
  },
  {
    "slug": "solve-real-world-problems-enter-smart-cities-bases-challenge-cooper-5doxc",
    "image": "/images/blog/solve-real-world-problems-enter-smart-cities-bases-challenge-cooper-5doxc.jpg",
    "title": "Solve Real-World Problems: Enter the Smart Cities Smart Bases Challenge",
    "category": "Community & Municipal Infrastructure",
    "date": "2025-06-19",
    "author": "GMA Team",
    "excerpt": "IF YOU NEED HELP SUBMITING YOUR INNOVATION PLEASE CONTACT US. We know what they will be looking for. Let us help you to frame up your winning submiss...",
    "linkedinUrl": "https://www.linkedin.com/pulse/solve-real-world-problems-enter-smart-cities-bases-challenge-cooper-5doxc"
  },
  {
    "slug": "do-miss-your-opportunity-apply-funding-under-following-kristin-cooper-elrbc",
    "image": "/images/blog/do-miss-your-opportunity-apply-funding-under-following-kristin-cooper-elrbc.jpg",
    "title": "Do not miss your opportunity to apply for funding under the following COPS Office Notice of Funding Opportunities!",
    "category": "Community & Municipal Infrastructure",
    "date": "2025-06-17",
    "author": "GMA Team",
    "excerpt": "Contact Caroline Winter to set up a FREE consultation with Grant Management Associates to evaluate your project proposal. Deadline for first part of...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-opportunities-community-infrastructure-kristin-cooper-cpzrc"
  },
  {
    "slug": "cops-funding-kristin-cooper-carter-xihgc",
    "image": "/images/blog/cops-funding-kristin-cooper-carter-xihgc.jpg",
    "title": "COPS Funding",
    "category": "Public Safety & Cybersecurity",
    "date": "2025-05-19",
    "author": "GMA Team",
    "excerpt": "The COPS Office has the following grant funding opportunities that are now open and accepting applications. Grant Management Associates (GMA) helps c...",
    "linkedinUrl": "https://www.linkedin.com/pulse/cops-funding-kristin-cooper-carter-xihgc"
  },
  {
    "slug": "summary-accf-report-implementing-president-trumps-cooper-carter-sy3yc",
    "image": "/images/blog/summary-accf-report-implementing-president-trumps-cooper-carter-sy3yc.jpg",
    "title": "Summary of ACCF Report: \"Implementing President Trump’s Energy Dominance Agenda: Past and Future Role of the Loan Programs Office\"",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2025-05-05",
    "author": "GMA Team",
    "excerpt": "The report by the American Council for Capital Formation (ACCF) examines the U.S. Department of Energy’s Loan Programs Office (LPO) as a strategic to...",
    "linkedinUrl": "https://www.linkedin.com/pulse/summary-accf-report-implementing-president-trumps-cooper-carter-sy3yc"
  },
  {
    "slug": "summary-mckinsey-report-powering-new-era-us-energy-cooper-carter-wwz6c",
    "image": "/images/blog/summary-mckinsey-report-powering-new-era-us-energy-cooper-carter-wwz6c.jpg",
    "title": "Summary of the McKinsey Report: \"Powering a New Era of US Energy Demand\"",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2025-05-05",
    "author": "GMA Team",
    "excerpt": "The McKinsey report outlines a dramatic surge in US energy demand, driven by reindustrialization, rapid growth in AI and data centers, and broad elec...",
    "linkedinUrl": "https://www.linkedin.com/pulse/summary-mckinsey-report-powering-new-era-us-energy-cooper-carter-wwz6c"
  },
  {
    "slug": "upcoming-federal-grant-opportunities-springsummer-cooper-carter-rjvdc",
    "image": "/images/blog/upcoming-federal-grant-opportunities-springsummer-cooper-carter-rjvdc.jpg",
    "title": "Upcoming Federal Grant Opportunities: Spring/Summer 2025 Deadlines",
    "category": "Federal Grants, Funding & Policy",
    "date": "2025-04-04",
    "author": "GMA Team",
    "excerpt": "As we move into the second quarter of 2025, several significant federal funding opportunities are available for rural communities, transportation pro...",
    "linkedinUrl": "https://www.linkedin.com/pulse/upcoming-federal-grant-opportunities-springsummer-cooper-carter-rjvdc"
  },
  {
    "slug": "does-grid-deployment-office-new-leadership-brings-cooper-carter-oxg5c",
    "image": "/images/blog/does-grid-deployment-office-new-leadership-brings-cooper-carter-oxg5c.jpg",
    "title": "DOE's Grid Deployment Office: New Leadership Brings Renewed Focus on Security and Affordability",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2025-04-03",
    "author": "GMA Team",
    "excerpt": "The Department of Energy's Grid Deployment Office (GDO) has announced a new leadership team that will reshape America's approach to grid infrastructu...",
    "linkedinUrl": "https://www.linkedin.com/pulse/does-grid-deployment-office-new-leadership-brings-cooper-carter-oxg5c"
  },
  {
    "slug": "observations-95m-plan-critical-clean-transportation-cooper-carter",
    "image": "/images/blog/observations-95m-plan-critical-clean-transportation-cooper-carter.jpg",
    "title": "Observations about the $95M-Plan for Critical Clean Transportation Investments in California",
    "category": "Transportation & Transit",
    "date": "2019-09-12",
    "author": "GMA Team",
    "excerpt": "The upcoming plan calls for: $32.7 million for light-duty EV charging infrastructure&nbsp; $30 million for medium- and heavy-duty ZEVs and infrastruc...",
    "linkedinUrl": "https://www.linkedin.com/pulse/observations-95m-plan-critical-clean-transportation-cooper-carter"
  },
  {
    "slug": "environmental-impact-bonds-kristin-cooper-carter",
    "image": "/images/blog/environmental-impact-bonds-kristin-cooper-carter.jpg",
    "title": "Environmental Impact Bonds",
    "category": "Environmental & Climate Finance",
    "date": "2018-11-05",
    "author": "GMA Team",
    "excerpt": "Environmental Impact Bonds (EIB) are private-sector investors willing to bet on a “pay-for-success” bond offering. This is a unique financial tool th...",
    "linkedinUrl": "https://www.linkedin.com/pulse/environmental-impact-bonds-kristin-cooper-carter"
  },
  {
    "slug": "fema-disaster-recovery-reform-kristin-cooper-carter",
    "image": "/images/blog/fema-disaster-recovery-reform-kristin-cooper-carter.jpg",
    "title": "FEMA Disaster Recovery Reform",
    "category": "Emergency Management, Disaster Resilience & Wildfire",
    "date": "2018-11-05",
    "author": "GMA Team",
    "excerpt": "The&nbsp;Disaster Recovery Reform Act of 2018 (DRRA) was signed into just recently. Agencies and governments receiving FEMA federal assistance will b...",
    "linkedinUrl": "https://www.linkedin.com/pulse/fema-disaster-recovery-reform-kristin-cooper-carter"
  },
  {
    "slug": "resilience-bond-what-can-do-your-community-kristin-cooper-carter",
    "image": "/images/blog/resilience-bond-what-can-do-your-community-kristin-cooper-carter.jpg",
    "title": "Resilience Bond - What is it and what can it do for your community?",
    "category": "Emergency Management, Disaster Resilience & Wildfire",
    "date": "2018-11-05",
    "author": "GMA Team",
    "excerpt": "A Resilience Bond is a new insurance instrument designed to help cashstrapped governments increase both physical protection and financial insurance a...",
    "linkedinUrl": "https://www.linkedin.com/pulse/resilience-bond-what-can-do-your-community-kristin-cooper-carter"
  },
  {
    "slug": "specialty-crop-block-grant-program-kristin-cooper-carter",
    "image": "/images/blog/fallback.svg",
    "title": "Specialty Crop Block Grant Program",
    "category": "Agriculture & Food",
    "date": "2018-10-03",
    "author": "GMA Team",
    "excerpt": "The California Department of Food and Agriculture (CDFA) conducts an annual competitive solicitation process to award Specialty Crop Block Grant Prog...",
    "linkedinUrl": "https://www.linkedin.com/pulse/specialty-crop-block-grant-program-kristin-cooper-carter"
  },
  {
    "slug": "gma-helps-agricultural-producers-apply-disaster-kristin-cooper-carter",
    "image": "/images/blog/gma-helps-agricultural-producers-apply-disaster-kristin-cooper-carter.jpg",
    "title": "GMA helps Agricultural Producers apply for Disaster Funding",
    "category": "Agriculture & Food",
    "date": "2018-05-01",
    "author": "GMA Team",
    "excerpt": "New details on eligibility for a new U.S. Department of Agriculture (USDA) disaster program have been released;&nbsp; 2017 Wildfires and Hurricanes I...",
    "linkedinUrl": "https://www.linkedin.com/pulse/gma-helps-agricultural-producers-apply-disaster-kristin-cooper-carter"
  },
  {
    "slug": "regional-centers-food-safety-training-kristin-cooper-carter",
    "image": "/images/blog/regional-centers-food-safety-training-kristin-cooper-carter.jpg",
    "title": "Regional Centers for Food Safety Training",
    "category": "Agriculture & Food",
    "date": "2018-04-20",
    "author": "GMA Team",
    "excerpt": "USDA’s National Institute for Food and Agriculture (NIFA) has issued a Request for Applications (RFA) that will provide nearly $6.6 million in fundin...",
    "linkedinUrl": "https://www.linkedin.com/pulse/regional-centers-food-safety-training-kristin-cooper-carter"
  },
  {
    "slug": "sbir-sttr-what-can-program-do-you-kristin-cooper-carter",
    "image": "/images/blog/sbir-sttr-what-can-program-do-you-kristin-cooper-carter.jpg",
    "title": "SBIR-STTR What can this program do for you?",
    "category": "Federal Grants, Funding & Policy",
    "date": "2018-04-20",
    "author": "GMA Team",
    "excerpt": "As part of last week's $99 million announcement by the U.S. Secretary of Energy Rick Perry for Small Business Innovation Research (SBIR) and Small Bu...",
    "linkedinUrl": "https://www.linkedin.com/pulse/sbir-sttr-what-can-program-do-you-kristin-cooper-carter"
  },
  {
    "slug": "fire-funding-fix-wildfire-suppression-kristin-cooper-carter",
    "image": "/images/blog/fire-funding-fix-wildfire-suppression-kristin-cooper-carter.jpg",
    "title": "Fire Funding Fix - Wildfire Suppression",
    "category": "Emergency Management, Disaster Resilience & Wildfire",
    "date": "2018-03-23",
    "author": "GMA Team",
    "excerpt": "U.S. Secretary of Agriculture Sonny Perdue today expressed his appreciation for the work of Congress to find a bipartisan fix for the way the U.S. Fo...",
    "linkedinUrl": "https://www.linkedin.com/pulse/fire-funding-fix-wildfire-suppression-kristin-cooper-carter"
  },
  {
    "slug": "affordable-housing-2018-omnibus-spending-kristin-cooper-carter",
    "image": "/images/blog/affordable-housing-2018-omnibus-spending-kristin-cooper-carter.jpg",
    "title": "Affordable Housing 2018 Omnibus Spending",
    "category": "Housing & Community Development",
    "date": "2018-03-22",
    "author": "GMA Team",
    "excerpt": "Congress released the text of its fiscal year (FY) 2018 omnibus spending package with significant increases for affordable housing and community deve...",
    "linkedinUrl": "https://www.linkedin.com/pulse/20141013152952-55517318-numbers-game"
  },
  {
    "slug": "usda-under-trump-kristin-cooper-carter",
    "image": "/images/blog/usda-under-trump-kristin-cooper-carter.jpg",
    "title": "USDA Under Trump",
    "category": "Agriculture & Food",
    "date": "2018-01-24",
    "author": "GMA Team",
    "excerpt": "USDA Program Priorities under the Trump Administration USDA’s 2018 Farm Bill and Legislative Principles: FARM PRODUCTION &amp; CONSERVATION Provide a...",
    "linkedinUrl": "https://www.linkedin.com/pulse/usda-under-trump-kristin-cooper-carter"
  },
  {
    "slug": "sbir-2017-kristin-cooper-carter",
    "image": "/images/blog/sbir-2017-kristin-cooper-carter.jpg",
    "title": "SBIR 2017",
    "category": "Federal Grants, Funding & Policy",
    "date": "2018-01-02",
    "author": "GMA Team",
    "excerpt": "SBIR Legislative Efforts in 2017 (Improvements or \"Deprovements\") from Rick Shindell of SBIR Insider At the end of the 114th Congress (December23, 20...",
    "linkedinUrl": "https://www.linkedin.com/pulse/sbir-2017-kristin-cooper-carter"
  },
  {
    "slug": "job-creation-rural-america-kristin-cooper-carter",
    "image": "/images/blog/job-creation-rural-america-kristin-cooper-carter.jpg",
    "title": "Job Creation in Rural America",
    "category": "Agriculture & Food",
    "date": "2017-11-02",
    "author": "GMA Team",
    "excerpt": "The USDA recently announced an investment of $2.5 Billion in Rural Electric Infrastructure These Loans Will Help Create Jobs and Spur Business Growth...",
    "linkedinUrl": "https://www.linkedin.com/pulse/job-creation-rural-america-kristin-cooper-carter"
  },
  {
    "slug": "hud-snaps-program-changes-kristin-cooper-carter",
    "image": "/images/blog/fallback.svg",
    "title": "HUD SNAPS Program Changes",
    "category": "General",
    "date": "2017-08-23",
    "author": "GMA Team",
    "excerpt": "Grant Management Associates has staff members that specialize in HUD programs. The SNAPS program opened Friday, July 14, 2017. It will close Thursday..."
  },
  {
    "slug": "epa-water-finance-clearinghouse-kristin-cooper-carter",
    "image": "/images/blog/fallback.svg",
    "title": "EPA Water Finance Clearinghouse",
    "category": "Water & Environmental Infrastructure",
    "date": "2017-08-04",
    "author": "GMA Team",
    "excerpt": "The Clearinghouse allows you to search a database with more than $10 billion in water funding sources and over 600 resources to support local water i...",
    "linkedinUrl": "https://www.linkedin.com/pulse/epa-water-finance-clearinghouse-kristin-cooper-carter"
  },
  {
    "slug": "sb-1-california-transportation-bill-kristin-cooper-carter",
    "image": "/images/blog/fallback.svg",
    "title": "SB 1 California Transportation Bill",
    "category": "Transportation & Transit",
    "date": "2017-07-26",
    "author": "GMA Team",
    "excerpt": "SB 1 is a landmark transportation investment to rebuild California by fixing neighborhood streets, freeways and bridges in communities across Califor...",
    "linkedinUrl": "https://www.linkedin.com/pulse/sb-1-california-transportation-bill-kristin-cooper-carter"
  },
  {
    "slug": "snaps-focus-new-joint-transitional-housing-rapid-cooper-carter",
    "image": "/images/blog/fallback.svg",
    "title": "SNAPS In Focus: The New Joint Transitional Housing and Rapid Re-Housing Component - Important Info from HUD",
    "category": "General",
    "date": "2017-07-13",
    "author": "GMA Team",
    "excerpt": "&nbsp; NEW IMPORTANT INFORMATION ABOUT HUD's SNAPS PROGRAM In the Registration Notice for the FY 2017 Continuum of Care (CoC) Program Competition, we..."
  },
  {
    "slug": "funding-us-cities-kristin-cooper-carter",
    "image": "/images/blog/funding-us-cities-kristin-cooper-carter.jpg",
    "title": "Funding for US Cities",
    "category": "Community & Municipal Infrastructure",
    "date": "2017-07-03",
    "author": "GMA Team",
    "excerpt": "You may have heard that Bloomberg Philanthropies has announced a $200 million initiative designed to spur innovation in city halls issues across the...",
    "linkedinUrl": "https://www.linkedin.com/pulse/funding-us-cities-kristin-cooper-carter"
  },
  {
    "slug": "agriculture-food-system-funding-kristin-cooper-carter",
    "image": "/images/blog/fallback.svg",
    "title": "Agriculture and Food System Funding",
    "category": "Agriculture & Food",
    "date": "2017-05-15",
    "author": "GMA Team",
    "excerpt": "National Institute of Food and Agriculture (NIFA), released a Request for Applications (RFA) for over $150 million to support research, extension and...",
    "linkedinUrl": "https://www.linkedin.com/pulse/agriculture-food-system-funding-kristin-cooper-carter"
  },
  {
    "slug": "public-comment-state-california-climate-plan-kristin-cooper-carter",
    "image": "/images/blog/fallback.svg",
    "title": "Public Comment on State of California  Climate Plan",
    "category": "Environmental & Climate Finance",
    "date": "2017-05-08",
    "author": "GMA Team",
    "excerpt": "Natural Resources Agency Seeks Public Comment on Update to the State’s Climate Adaptation Plan SACRAMENTO, Calif. – Today the California Natural Reso...",
    "linkedinUrl": "https://www.linkedin.com/pulse/public-comment-state-california-climate-plan-kristin-cooper-carter"
  },
  {
    "slug": "new-funding-food-safety-outreach-program-fsop-kristin-cooper-carter",
    "image": "/images/blog/new-funding-food-safety-outreach-program-fsop-kristin-cooper-carter.jpg",
    "title": "NEW FUNDING - Food Safety Outreach Program (FSOP)",
    "category": "Agriculture & Food",
    "date": "2017-05-02",
    "author": "GMA Team",
    "excerpt": "According to the National Sustainable Agriculture Coalition - This program – the Food Safety Outreach Program (FSOP) – received first-time funding in...",
    "linkedinUrl": "https://www.linkedin.com/pulse/new-funding-food-safety-outreach-program-fsop-kristin-cooper-carter"
  },
  {
    "slug": "grant-writing-workshop-free-nevada-city-ca-kristin-cooper-carter",
    "image": "/images/blog/fallback.svg",
    "title": "Grant Writing Workshop - FREE - Nevada City CA",
    "category": "Federal Grants, Funding & Policy",
    "date": "2016-10-17",
    "author": "GMA Team",
    "excerpt": "MEET THE EXPERT:&nbsp;KRISTIN COOPER-CARTER &nbsp; &nbsp; Putting Together a Successful Grant Application &nbsp; A wide variety of organizations have...",
    "linkedinUrl": "https://www.linkedin.com/pulse/grant-writing-workshop-free-nevada-city-ca-kristin-cooper-carter"
  },
  {
    "slug": "how-turn-big-ideas-bucks-kristin-cooper-carter",
    "image": "/images/blog/how-turn-big-ideas-bucks-kristin-cooper-carter.jpg",
    "title": "How to Turn Big Ideas into Big Bucks",
    "category": "General / Grant Management",
    "date": "2016-09-14",
    "author": "GMA Team",
    "excerpt": "You’re ready to go after some grant money. You have a strong program that meets a compelling need. You have data to support your approach. You’ve eve...",
    "linkedinUrl": "https://www.linkedin.com/pulse/how-turn-big-ideas-bucks-kristin-cooper-carter"
  },
  {
    "slug": "economic-development-initiatives-eda-regional-innovation-strategies",
    "image": "/images/blog/fallback.svg",
    "title": "Economic Development Initiatives: EDA Regional Innovation Strategies (RIS)",
    "category": "Economic Development & Business Growth",
    "date": "2016-09-13",
    "author": "Kristin Cooper",
    "excerpt": "EDA’s Regional Innovation Strategies (RIS) program supports cluster-focused innovation activities that spur job creation and economic growth across the nation."
  },
  {
    "slug": "sunshot-program-community-impact-kristin-cooper-carter",
    "image": "/images/blog/sunshot-program-community-impact-kristin-cooper-carter.jpg",
    "title": "SunShot Program-Community Impact",
    "category": "Energy, Clean Technology & Critical Minerals",
    "date": "2016-08-01",
    "author": "GMA Team",
    "excerpt": "The SunShot Program is seeking your input.&nbsp; They have a new program that encourages teams across the country to compete to bring community solar...",
    "linkedinUrl": "https://www.linkedin.com/pulse/sunshot-program-community-impact-kristin-cooper-carter"
  },
  {
    "slug": "curtail-grant-writing-stress",
    "image": "/images/blog/curtail-grant-writing-stress.jpg",
    "title": "Curtail Grant Writing Stress",
    "category": "Federal Grants, Funding & Policy",
    "date": "2016-03-17",
    "author": "GMA Team",
    "excerpt": "The key to reducing the stress of developing grant proposals? Control&nbsp;the deadline - don't let it control you.&nbsp;&nbsp; Deadline = Stress How...",
    "linkedinUrl": "https://www.linkedin.com/pulse/20141002235221-55517318-grant-writing-success"
  },
  {
    "slug": "promise-zones-kristin-cooper-carter",
    "image": "/images/blog/fallback.svg",
    "title": "The Promise of Promise Zones",
    "category": "General",
    "date": "2015-05-29",
    "author": "GMA Team",
    "excerpt": "In the Summer of 2015 HUD will publish a Notice in the Federal Register requesting public comment on the proposed selection process, criteria, and su..."
  },
  {
    "slug": "why-should-you-reconsider-partnering-national-labs-cooper-carter",
    "image": "/images/blog/why-should-you-reconsider-partnering-national-labs-cooper-carter.jpg",
    "title": "Why should you reconsider partnering with National Labs",
    "category": "General / Grant Management",
    "date": "2015-02-18",
    "author": "GMA Team",
    "excerpt": "There is growing recognition that DOE's 17 national labs have not made technology transfer, commercialization, or metropolitan cluster development a...",
    "linkedinUrl": "https://www.linkedin.com/pulse/why-should-you-reconsider-partnering-national-labs-cooper-carter"
  },
  {
    "slug": "holiday-grant-writing-kristin-cooper-carter",
    "image": "/images/blog/holiday-grant-writing-kristin-cooper-carter.jpg",
    "title": "Holiday Grant Writing",
    "category": "Federal Grants, Funding & Policy",
    "date": "2014-12-22",
    "author": "GMA Team",
    "excerpt": "I cannot recall a holiday season that has not been hijacked by the deadline of a grant proposal. This year is no different. Many state and federal ag...",
    "linkedinUrl": "https://www.linkedin.com/pulse/holiday-grant-writing-kristin-cooper-carter"
  },
  {
    "slug": "20141013152952-55517318-numbers-game",
    "image": "/images/blog/20141013152952-55517318-numbers-game.jpg",
    "title": "Numbers Game",
    "category": "General / Grant Management",
    "date": "2014-10-13",
    "author": "GMA Team",
    "excerpt": "When writing grant proposals you must keep in mind that for the most part it is a numbers game. The Funding Agency provides you with a set criteria t...",
    "linkedinUrl": "https://www.linkedin.com/pulse/20141013152952-55517318-numbers-game"
  },
  {
    "slug": "20141002235221-55517318-grant-writing-success",
    "image": "/images/blog/20141002235221-55517318-grant-writing-success.jpg",
    "title": "Grant Writing Success",
    "category": "Federal Grants, Funding & Policy",
    "date": "2014-10-02",
    "author": "GMA Team",
    "excerpt": "A lot of people ask me what it takes to be successful in getting grant proposals funded. The key to being successful in grant applications is to deve...",
    "linkedinUrl": "https://www.linkedin.com/pulse/20141002235221-55517318-grant-writing-success"
  }
];
