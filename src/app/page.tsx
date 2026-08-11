import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

const projectGoals = [
  {
    title: "Build Trust",
    text: "Create an immediate professional first impression that reinforces the quality of your business.",
  },
  {
    title: "Increase Foot Traffic",
    text: "Guide visitors toward visiting one of your two locations by making directions, menus, and events easy to find.",
  },
  {
    title: "Increase Online Orders",
    text: "Create a smooth path from viewing the menu to ordering through Square.",
  },
  {
    title: "Showcase Your Brand",
    text: "Capture the excitement of game day, your Mizzou identity, and the atmosphere that makes Ray's SportsHouse unique.",
  },
  {
    title: "Support Future Growth",
    text: "Develop a website that can easily grow as additional locations and features are added.",
  },
];

const scopeSections = [
  {
    number: "01",
    title: "Homepage",
    goal: "Create excitement within the first few seconds and encourage visitors to continue exploring the website.",
    intro:
      "The homepage serves as the digital front door of your business and immediately communicates who Ray's SportsHouse is, what makes you different, and why customers should visit.",
    includes: [
      "Full-width hero section",
      "Brand introduction",
      "Featured food & drinks",
      "Upcoming events preview",
      "Featured locations",
      "Customer-focused calls-to-action",
      "Quick access to online ordering",
      "Contact information",
    ],
  },
  {
    number: "02",
    title: "About Us",
    goal: "Build credibility and create a stronger emotional connection with customers.",
    intro:
      "Customers enjoy supporting businesses with personality. This page will tell the story behind Ray's SportsHouse while reinforcing your connection to the local community and Mizzou culture.",
    includes: [
      "Your story",
      "Brand mission",
      "Community involvement",
      "Sports atmosphere",
      "Team culture",
      "Professional photography",
    ],
  },
  {
    number: "03",
    title: "Events & News",
    goal: "Encourage repeat visits by giving customers something new to check regularly.",
    intro:
      "Instead of maintaining separate pages, events and news will be combined into one dynamic section that's easier to manage.",
    includes: [
      "Game Day Specials",
      "Live Events",
      "Happy Hour",
      "Community Events",
      "Seasonal Promotions",
      "Special Announcements",
    ],
  },
  {
    number: "04",
    title: "Locations",
    goal: "Make it simple for customers to find either location and allow additional locations to be added in the future.",
    intro:
      "The locations page will support both Soulard and West with clear visitor information, photography, and maps.",
    includes: [
      "Soulard address, hours, Google Maps, contact details, and photos",
      "West location introduction, contact details, hours, Google Maps, and photos",
      "Expandable structure for additional future locations",
    ],
  },
  {
    number: "05",
    title: "Menu",
    goal: "Present an attractive digital menu designed to increase online ordering.",
    intro:
      "Your existing Square ordering platform will remain in place, ensuring customers enjoy a familiar and seamless checkout experience.",
    includes: [
      "Food categories",
      "Drinks",
      "Signature items",
      "Featured photography",
      "Direct Order Online button",
      "Square ordering integration",
    ],
  },
  {
    number: "06",
    title: "Contact",
    goal: "Give customers a simple, reliable way to reach the team and find key business information.",
    intro:
      "The contact page will be clean, direct, mobile-friendly, and action-focused.",
    includes: [
      "Contact form",
      "Phone number",
      "Email",
      "Business hours",
      "Social media links",
      "Google Map",
    ],
  },
];

const featureGroups = [
  {
    title: "Fully Custom Design",
    text: "Every page is uniquely designed for Ray's SportsHouse. No templates. No copied layouts.",
  },
  {
    title: "Custom Development",
    text: "Professionally developed using modern technologies for better speed, security, and long-term scalability.",
  },
  {
    title: "Mobile Responsive",
    text: "Optimized for mobile phones, tablets, laptops, and desktop computers.",
  },
  {
    title: "Fast Performance",
    text: "Optimized loading speeds improve user experience and reduce visitor drop-off.",
  },
  {
    title: "On-Page SEO",
    text: "Includes SEO-friendly URLs, meta titles, meta descriptions, image optimization, proper heading structure, and Google search best practices.",
  },
  {
    title: "User Experience Design",
    text: "Every section is strategically designed to help visitors quickly find what they need and encourage action.",
  },
  {
    title: "Future-Ready",
    text: "Can easily expand with additional locations, reservations, gift cards, loyalty programs, careers, and private events.",
  },
];

const complimentaryServices = [
  {
    title: "Brand Refinement",
    text: "We'll optimize your existing brand assets for digital use while fully respecting your approved primary logo.",
  },
  {
    title: "Ray's SportsHouse West Logo",
    text: "We'll create a Ray's SportsHouse West logo variation that aligns with your current branding.",
  },
  {
    title: "Business Card Design",
    text: "A professionally designed business card matching your visual identity is included as our gift to your team.",
  },
];

const trainingItems = [
  "Personalized video tutorial",
  "Website editing guide",
  "Event update walkthrough",
  "Image replacement guide",
  "Text editing instructions",
];

const maintenanceItems = [
  "Bug fixes",
  "Minor content updates",
  "Technical support",
  "Performance review",
  "Launch assistance",
];

const timeline = [
  {
    week: "Week 1",
    items: [
      "Project kickoff",
      "Content collection",
      "Homepage design",
      "Design approval",
    ],
  },
  {
    week: "Week 2",
    items: [
      "Website development",
      "Responsive design",
      "Page creation",
      "Client reviews",
    ],
  },
  {
    week: "Week 3",
    items: [
      "SEO implementation",
      "Square integration",
      "Testing",
      "Final content polish",
    ],
  },
  {
    week: "Week 4",
    items: [
      "Final revisions",
      "Launch",
      "Training",
      "Post-launch support begins",
    ],
  },
];

const investmentIncludes = [
  "Custom Website Design",
  "Custom Development",
  "Mobile Optimization",
  "Five Custom Pages",
  "Square Integration",
  "Contact Form",
  "Basic SEO Setup",
  "Brand Refinement",
  "Ray's SportsHouse West Logo",
  "Business Card Design",
  "Website Training Video",
  "15 Days Post-Launch Support",
];

const whyItems = [
  "A fully custom website built specifically for your business.",
  "Clean, scalable code, no templates or AI-generated websites.",
  "Mobile-first design for today's users.",
  "SEO-ready architecture from day one.",
  "Transparent communication and dependable support.",
  "A long-term technology partner invested in your success.",
];

const nextSteps = [
  "Review and approve this proposal.",
  "Sign the service agreement.",
  "Submit the initial $350 deposit.",
  "Share your final brand assets and content.",
  "We begin development immediately.",
];

function CheckIcon() {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-sm font-black text-black shadow-[0_0_18px_rgba(250,204,21,0.35)]">
      ✓
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-sm font-black uppercase tracking-[0.32em] text-yellow-400">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-black tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-lg leading-8 text-zinc-300">{description}</p>
      ) : null}
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur">
      <div className="text-3xl font-black text-yellow-300">{value}</div>
      <div className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
        {label}
      </div>
    </div>
  );
}

export default async function HomePage() {
  await db.execute(sql`select 1`);

  return (
    <main className="min-h-screen overflow-hidden bg-[#090806] text-white">
      <section className="relative isolate min-h-screen px-6 py-8 sm:px-10 lg:px-16">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_20%,rgba(250,204,21,0.22),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(234,179,8,0.14),transparent_26%),linear-gradient(135deg,#090806_0%,#171008_45%,#070707_100%)]" />
        <div className="absolute inset-0 -z-10 opacity-[0.16] [background-image:linear-gradient(rgba(255,255,255,.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.22)_1px,transparent_1px)] [background-size:44px_44px]" />
        <div className="absolute right-[-12rem] top-24 -z-10 h-[34rem] w-[34rem] rounded-full bg-yellow-400/20 blur-3xl" />
        <div className="absolute bottom-[-12rem] left-[-8rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-amber-700/30 blur-3xl" />

        <header className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/30 px-5 py-4 shadow-2xl backdrop-blur-md">
          <a href="#top" className="flex items-center gap-3" aria-label="Ray's SportsHouse proposal home">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-yellow-300 text-xl font-black text-black shadow-[0_0_30px_rgba(250,204,21,.45)]">
              R
            </span>
            <span>
              <span className="block text-sm font-black uppercase tracking-[0.28em] text-white">
                Ray's SportsHouse
              </span>
              <span className="block text-xs font-bold uppercase tracking-[0.22em] text-yellow-300">
                Website Proposal
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-bold text-zinc-300 lg:flex">
            <a className="transition hover:text-yellow-300" href="#scope">Scope</a>
            <a className="transition hover:text-yellow-300" href="#features">Features</a>
            <a className="transition hover:text-yellow-300" href="#timeline">Timeline</a>
            <a className="transition hover:text-yellow-300" href="#investment">Investment</a>
          </nav>
          <a
            href="#next-steps"
            className="rounded-full bg-yellow-300 px-5 py-3 text-sm font-black uppercase tracking-[0.16em] text-black transition hover:-translate-y-0.5 hover:bg-yellow-200"
          >
            Start Project
          </a>
        </header>

        <div id="top" className="mx-auto grid max-w-7xl items-center gap-12 py-20 lg:grid-cols-[1.08fr_.92fr] lg:py-28">
          <div>
            <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-yellow-300/30 bg-yellow-300/10 px-5 py-3 text-sm font-bold text-yellow-200 shadow-[0_0_40px_rgba(250,204,21,.12)]">
              <span>Prepared for Megan Nesbitt / Ownership Team</span>
              <span className="hidden h-1 w-1 rounded-full bg-yellow-300 sm:block" />
              <span>August 07th, 2026</span>
            </div>
            <h1 className="mt-8 max-w-5xl text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Building more than a website for Ray's SportsHouse.
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-9 text-zinc-200">
              A custom digital experience designed to make visitors feel like they are already inside Ray's SportsHouse: game day energy, Mizzou-inspired personality, great food, loyal customers, and a clear path to visit or order online.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#preview"
                className="rounded-full bg-yellow-300 px-8 py-4 text-center text-sm font-black uppercase tracking-[0.18em] text-black shadow-[0_20px_60px_rgba(250,204,21,.28)] transition hover:-translate-y-1 hover:bg-yellow-200"
              >
                Preview Design Direction
              </a>
              <a
                href="#investment"
                className="rounded-full border border-white/15 bg-white/10 px-8 py-4 text-center text-sm font-black uppercase tracking-[0.18em] text-white transition hover:-translate-y-1 hover:border-yellow-300/70 hover:text-yellow-200"
              >
                View Investment
              </a>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              <StatCard value="$700" label="One-time investment" />
              <StatCard value="3–4" label="Week project timeline" />
              <StatCard value="15" label="Days support included" />
            </div>
          </div>

          <div id="preview" className="relative">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-yellow-300/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-zinc-950 shadow-2xl">
              <div className="border-b border-white/10 bg-white/5 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-300" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                  <span className="ml-4 rounded-full bg-black/40 px-4 py-1 text-xs font-bold text-zinc-400">
                    rayssportshouse.com
                  </span>
                </div>
              </div>
              <div className="relative min-h-[34rem] p-7">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(250,204,21,.24),transparent_36%),linear-gradient(180deg,rgba(255,255,255,.07),transparent)]" />
                <div className="relative rounded-[1.75rem] border border-yellow-300/25 bg-black/60 p-7">
                  <p className="text-xs font-black uppercase tracking-[0.34em] text-yellow-300">
                    Mizzou-inspired sports house
                  </p>
                  <h3 className="mt-5 text-4xl font-black leading-none text-white">
                    Food. Drinks. Game Day. Two Locations.
                  </h3>
                  <p className="mt-4 text-base leading-7 text-zinc-300">
                    A bold homepage concept with fast access to menu, locations, events, and Square ordering.
                  </p>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {[
                      "Order Online",
                      "Browse Menu",
                      "Find Soulard",
                      "Explore West",
                    ].map((item) => (
                      <div key={item} className="rounded-2xl bg-white/10 p-4 text-sm font-black text-white">
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="mt-7 rounded-2xl bg-yellow-300 p-5 text-black">
                    <p className="text-sm font-black uppercase tracking-[0.24em]">Live Website Concept</p>
                    <p className="mt-2 text-lg font-black">
                      Not a template. Not the final website. A visual concept to guide feedback before development begins.
                    </p>
                  </div>
                </div>
                <div className="relative mt-5 grid grid-cols-3 gap-3">
                  <div className="h-24 rounded-3xl bg-[linear-gradient(135deg,#facc15,#92400e)]" />
                  <div className="h-24 rounded-3xl bg-[linear-gradient(135deg,#27272a,#111827)]" />
                  <div className="h-24 rounded-3xl bg-[linear-gradient(135deg,#fde047,#18181b)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-zinc-950 px-6 py-8 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm font-bold uppercase tracking-[0.18em] text-zinc-400 md:flex-row md:items-center md:justify-between">
          <p>Prepared by Sean Miller / Web Designs Lab</p>
          <p>Custom design • Custom development • Square integration • SEO-ready</p>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Executive Summary"
            title="Your website should reflect the same energy customers already love."
          />
          <div className="space-y-6 text-lg leading-9 text-zinc-300">
            <p>
              Ray's SportsHouse already has something many businesses spend years trying to build: an identity. You have loyal customers, recognizable branding, a strong Mizzou-inspired atmosphere, great food, and an experience people genuinely enjoy.
            </p>
            <p>
              Today's customers almost always visit a business online before walking through the front door. Within a few seconds, they decide whether your business feels trustworthy, exciting, and worth visiting.
            </p>
            <p>
              Our objective is to create a digital experience that makes visitors feel like they're already inside Ray's SportsHouse. The website won't simply display information; it will encourage action.
            </p>
            <div className="grid gap-3 pt-4 sm:grid-cols-2">
              {[
                "Find their nearest location",
                "Browse the menu",
                "Check upcoming events",
                "Order online through Square",
                "Contact your team",
                "Experience the personality of your brand",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <CheckIcon />
                  <span className="text-base font-bold text-white">{item}</span>
                </div>
              ))}
            </div>
            <div className="rounded-[2rem] border border-yellow-300/25 bg-yellow-300/10 p-7">
              <p className="text-xl font-black text-yellow-200">
                Because your branding, photography, and logo already exist, we can focus entirely on creating an engaging, modern website that highlights everything customers already love about Ray's SportsHouse.
              </p>
              <p className="mt-4 font-black uppercase tracking-[0.22em] text-white">
                No templates. No generic layouts. No AI-generated websites.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24 text-zinc-950 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.32em] text-yellow-600">Project Goals</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
                Five outcomes designed to turn visitors into customers.
              </h2>
            </div>
            <p className="text-lg leading-8 text-zinc-600">
              The proposed website is structured around clear business objectives: stronger trust, more foot traffic, more online orders, better brand storytelling, and a foundation that can grow with future locations and features.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {projectGoals.map((goal, index) => (
              <article key={goal.title} className="rounded-[2rem] border border-zinc-200 bg-zinc-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-lg font-black text-yellow-300">
                  {index + 1}
                </div>
                <h3 className="mt-6 text-xl font-black">{goal.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">{goal.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="scope" className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Scope of Work"
            title="A complete site experience built around the customer journey."
            description="Every proposed page is designed with a clear purpose: make Ray's SportsHouse feel exciting, trustworthy, easy to visit, and easy to order from."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {scopeSections.map((section) => (
              <article key={section.title} className="group rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 transition hover:-translate-y-1 hover:border-yellow-300/40 hover:bg-white/[0.07]">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.28em] text-yellow-300">{section.number}</p>
                    <h3 className="mt-3 text-3xl font-black text-white">{section.title}</h3>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-yellow-300/15 text-center text-3xl leading-[3.5rem] transition group-hover:bg-yellow-300 group-hover:text-black">
                    ★
                  </div>
                </div>
                <p className="mt-5 text-base leading-8 text-zinc-300">{section.intro}</p>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {section.includes.map((item) => (
                    <div key={item} className="flex gap-3 rounded-2xl bg-black/25 p-4">
                      <CheckIcon />
                      <span className="text-sm font-semibold leading-6 text-zinc-200">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-7 rounded-2xl border border-yellow-300/20 bg-yellow-300/10 p-5">
                  <p className="text-sm font-black uppercase tracking-[0.2em] text-yellow-300">Goal</p>
                  <p className="mt-2 text-base font-bold leading-7 text-white">{section.goal}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="relative overflow-hidden bg-zinc-950 px-6 py-24 sm:px-10 lg:px-16">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-yellow-300/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Website Features"
            title="Modern, fast, mobile-ready, and designed for growth."
            description="The new Ray's SportsHouse website will be built to look professional, load quickly, support customer action, and expand as the business grows."
            align="center"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featureGroups.map((feature) => (
              <article key={feature.title} className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-7">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-300 text-xl font-black text-black">
                  ✓
                </div>
                <h3 className="text-2xl font-black text-white">{feature.title}</h3>
                <p className="mt-4 text-base leading-8 text-zinc-300">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <SectionHeading
              eyebrow="Complimentary Services"
              title="Additional brand support included at no extra cost."
            />
          </div>
          <div className="grid gap-5 lg:col-span-2">
            {complimentaryServices.map((service) => (
              <article key={service.title} className="rounded-[2rem] border border-yellow-300/20 bg-yellow-300/10 p-7">
                <h3 className="text-2xl font-black text-yellow-200">{service.title}</h3>
                <p className="mt-3 text-lg leading-8 text-zinc-200">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24 text-zinc-950 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <article className="rounded-[2rem] bg-zinc-950 p-8 text-white shadow-2xl">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-yellow-300">Training & Support</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight">Your team will be able to manage content confidently.</h2>
            <p className="mt-5 text-lg leading-8 text-zinc-300">
              Included after launch: personalized guidance that makes everyday website updates simple for the Ray's SportsHouse team.
            </p>
            <div className="mt-8 grid gap-3">
              {trainingItems.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                  <CheckIcon />
                  <span className="font-bold">{item}</span>
                </div>
              ))}
            </div>
          </article>
          <article className="rounded-[2rem] border border-zinc-200 bg-zinc-50 p-8 shadow-sm">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-yellow-600">Post-Launch Maintenance</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight">Complimentary 15-day support after launch.</h2>
            <p className="mt-5 text-lg leading-8 text-zinc-600">
              Launch support helps ensure the website opens smoothly, stays polished, and receives quick attention for minor launch needs.
            </p>
            <div className="mt-8 grid gap-3">
              {maintenanceItems.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                  <CheckIcon />
                  <span className="font-bold">{item}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section id="timeline" className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Project Timeline"
            title="A focused 3–4 week path from kickoff to launch."
            description="The schedule keeps momentum high while allowing time for strategy, design, development, SEO setup, Square integration, testing, client reviews, revisions, launch, and training."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {timeline.map((phase) => (
              <article key={phase.week} className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-7">
                <h3 className="text-3xl font-black text-yellow-300">{phase.week}</h3>
                <div className="mt-6 space-y-3">
                  {phase.items.map((item) => (
                    <div key={item} className="flex gap-3 rounded-2xl bg-black/25 p-4">
                      <CheckIcon />
                      <span className="text-sm font-bold leading-6 text-zinc-200">{item}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="investment" className="bg-white px-6 py-24 text-zinc-950 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.95fr_1.05fr] lg:items-start">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.32em] text-yellow-600">Investment</p>
            <h2 className="mt-4 text-5xl font-black tracking-tight md:text-6xl">$700 one-time total investment.</h2>
            <p className="mt-6 text-lg leading-8 text-zinc-600">
              The project includes custom website design, custom development, mobile optimization, Square integration, SEO setup, training, and complimentary brand support.
            </p>
            <div className="mt-8 overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-50">
              <div className="grid grid-cols-2 border-b border-zinc-200 bg-zinc-950 px-6 py-4 text-sm font-black uppercase tracking-[0.18em] text-white">
                <span>Milestone</span>
                <span className="text-right">Amount</span>
              </div>
              <div className="grid grid-cols-2 px-6 py-5 text-lg font-bold">
                <span>Project Start</span>
                <span className="text-right">$350.00</span>
              </div>
              <div className="grid grid-cols-2 border-t border-zinc-200 px-6 py-5 text-lg font-bold">
                <span>On Completion</span>
                <span className="text-right">$350.00</span>
              </div>
              <div className="grid grid-cols-2 border-t border-zinc-200 bg-yellow-300 px-6 py-5 text-xl font-black">
                <span>Total</span>
                <span className="text-right">$700.00</span>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] bg-zinc-950 p-8 text-white shadow-2xl">
            <h3 className="text-3xl font-black">Included</h3>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {investmentIncludes.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <CheckIcon />
                  <span className="text-sm font-bold leading-6">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Why Web Designs Lab?"
              title="A website should look good and help your business grow."
              description="Our process combines strategy, user psychology, thoughtful design, and modern development to create websites that build trust, strengthen your brand, and encourage customers to take action."
            />
          </div>
          <div className="grid gap-4">
            {whyItems.map((item) => (
              <div key={item} className="flex items-start gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5">
                <CheckIcon />
                <p className="text-lg font-bold leading-8 text-zinc-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="next-steps" className="relative overflow-hidden bg-yellow-300 px-6 py-24 text-black sm:px-10 lg:px-16">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,#000_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.32em]">Next Steps</p>
            <h2 className="mt-4 text-5xl font-black leading-none tracking-tight md:text-6xl">
              Getting started is simple.
            </h2>
            <p className="mt-6 text-xl font-bold leading-9 text-black/75">
              Within 3–4 weeks, Ray's SportsHouse can have a modern, professionally built website that reflects the in-person experience, supports both locations, and provides a strong digital foundation for future growth.
            </p>
          </div>
          <div className="rounded-[2rem] bg-black p-8 text-white shadow-2xl">
            <div className="space-y-4">
              {nextSteps.map((step, index) => (
                <div key={step} className="flex gap-4 rounded-2xl bg-white/10 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-lg font-black text-black">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-lg font-bold leading-8">{step}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-yellow-300/40 bg-yellow-300/10 p-6">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-yellow-300">Proposal prepared by</p>
              <p className="mt-2 text-2xl font-black">Sean Miller / Web Designs Lab</p>
              <p className="mt-2 text-zinc-300">For Megan Nesbitt / Ownership Team</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
