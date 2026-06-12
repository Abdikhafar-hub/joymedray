import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { FileText, BookOpen, HelpCircle, Newspaper } from "lucide-react";
import img from "@/assets/solution-it.jpg";

const ARTICLES = [
  { tag: "Guide", title: "How to plan an ICU build-out in an African hospital", desc: "Site requirements, equipment list, gas planning and staffing considerations." },
  { tag: "White Paper", title: "Choosing the right CT scanner for a county referral hospital", desc: "Slice count, throughput, service footprint and total cost of ownership." },
  { tag: "Article", title: "On-site oxygen plants vs. cylinder supply: a TCO comparison", desc: "When PSA oxygen makes sense, payback timeline and operational considerations." },
  { tag: "Guide", title: "Setting up a 10-station dialysis center", desc: "Equipment, RO water, layout, staffing and reuse protocols." },
  { tag: "Article", title: "Biomedical equipment AMC: what to include in the SLA", desc: "Response times, parts coverage, calibration cadence and uptime guarantees." },
  { tag: "Newsroom", title: "Joymedray completes 200-bed referral hospital equipping", desc: "Project delivery across imaging, theatre, ICU, NBU and laboratory." },
];

const FAQ = [
  { q: "Does Joymedray sell directly online?", a: "No. We deliver enterprise healthcare projects through structured procurement — RFQs, tenders and framework agreements. Pricing is provided on request after a brief specification dialogue." },
  { q: "Which countries do you serve?", a: "Headquartered in Nairobi, we deliver projects across Kenya, Uganda, Tanzania, Rwanda, Ethiopia and selected markets in East and Central Africa." },
  { q: "Do you provide installation and maintenance?", a: "Yes. Every equipment supply includes site planning, installation, commissioning, user training and an optional annual maintenance contract (AMC)." },
  { q: "Are you PPDA registered?", a: "Yes. Joymedray Ltd is a pre-qualified supplier across multiple government tenders, parastatals, donor-funded programs and county procurement frameworks." },
  { q: "How are spare parts supplied?", a: "Through direct OEM channels with stocked consumables in Nairobi and regional logistics to neighbouring countries." },
];

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Knowledge Center & Resources | Joymedray Ltd" },
      { name: "description", content: "Healthcare infrastructure guides, equipment planning resources, biomedical engineering FAQs and project news from Joymedray." },
      { property: "og:title", content: "Knowledge Center — Joymedray Ltd" },
      { property: "og:url", content: "/resources" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: ResourcesPage,
});

const ICONS = { Guide: BookOpen, "White Paper": FileText, Article: Newspaper, Newsroom: Newspaper } as const;

function ResourcesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Knowledge Center"
        title="Guides, white papers and project insight"
        intro="Practical resources for hospital developers, procurement teams, biomedical engineers and donor program managers planning healthcare infrastructure investments."
        image={img}
        crumbs={[{ label: "Resources" }]}
      />

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Featured articles</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((a) => {
              const Icon = ICONS[a.tag as keyof typeof ICONS] ?? FileText;
              return (
                <article key={a.title} className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-secondary" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-secondary">{a.tag}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-primary">{a.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{a.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-secondary" />
            <h2 className="text-2xl font-bold">Frequently asked questions</h2>
          </div>
          <dl className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
            {FAQ.map((f) => (
              <div key={f.q} className="p-6">
                <dt className="text-base font-semibold text-primary">{f.q}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </SiteLayout>
  );
}
