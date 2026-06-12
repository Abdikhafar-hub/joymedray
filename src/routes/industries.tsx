import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Building2, Landmark, HeartHandshake, GraduationCap, Factory, Stethoscope } from "lucide-react";
import img from "@/assets/about-hospital.jpg";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve | Joymedray Ltd" },
      { name: "description", content: "Joymedray supplies medical technology and hospital infrastructure to government hospitals, private hospital groups, faith-based health systems, donors and corporate health programs." },
      { property: "og:title", content: "Industries Served — Joymedray Ltd" },
      { property: "og:url", content: "/industries" },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
  }),
  component: IndustriesPage,
});

const ITEMS = [
  { icon: Landmark, title: "Government & County Hospitals", body: "Equipping referral, county and sub-county hospitals through PPDA-compliant procurement." },
  { icon: Building2, title: "Private Hospital Groups", body: "Turnkey department roll-outs and multi-site equipment standardisation." },
  { icon: HeartHandshake, title: "Faith-Based & Mission Hospitals", body: "Sustainable equipment, training and biomedical support for FBO networks." },
  { icon: Factory, title: "Donor & NGO Programs", body: "Specification, framework supply and last-mile installation for USAID, GAVI, World Bank and EU programs." },
  { icon: Stethoscope, title: "Clinics & Specialist Centers", body: "Dental, dialysis, ophthalmology, IVF, imaging and outpatient day-care setups." },
  { icon: GraduationCap, title: "Medical Schools & Research", body: "Teaching hospital simulators, skills labs and research equipment." },
];

function IndustriesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Industries"
        title="Healthcare partners across every tier of the system"
        intro="We support a diverse base of healthcare providers, financiers and implementers — from national ministries of health to single-clinic entrepreneurs."
        image={img}
        crumbs={[{ label: "Industries" }]}
      />
      <section className="bg-surface py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {ITEMS.map((i) => (
            <div key={i.title} className="rounded-2xl bg-card p-8 shadow-[var(--shadow-card)]">
              <i.icon className="h-10 w-10 text-secondary" />
              <h3 className="mt-4 text-lg font-semibold text-primary">{i.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{i.body}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
