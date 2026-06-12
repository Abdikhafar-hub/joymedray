import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Wrench, ClipboardCheck, Activity, Headphones, BookOpen, Truck, ShieldCheck, Cpu } from "lucide-react";
import img from "@/assets/solution-biomed.jpg";

export const Route = createFileRoute("/biomedical-engineering")({
  head: () => ({
    meta: [
      { title: "Biomedical Engineering Services | Joymedray Ltd" },
      { name: "description", content: "Installation, calibration, preventive maintenance, repair and lifecycle support for medical equipment across East and Central Africa." },
      { property: "og:title", content: "Biomedical Engineering — Joymedray Ltd" },
      { property: "og:url", content: "/biomedical-engineering" },
    ],
    links: [{ rel: "canonical", href: "/biomedical-engineering" }],
  }),
  component: BiomedPage,
});

function BiomedPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Biomedical Engineering"
        title="Keeping medical equipment alive — every hour, every shift."
        intro="Our biomedical engineering division provides installation, commissioning, calibration, preventive maintenance, repair, spare-parts supply and clinical-engineering consulting for public and private hospitals."
        image={img}
        crumbs={[{ label: "Biomedical Engineering" }]}
      />

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Service capabilities</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Wrench, t: "Installation & Commissioning", d: "Site readiness, electrical and gas verification, OEM commissioning protocols." },
              { icon: ClipboardCheck, t: "Preventive Maintenance", d: "Quarterly / bi-annual / annual PPM plans with documented checklists." },
              { icon: Activity, t: "Calibration & QA", d: "Traceable calibration for diagnostic, monitoring and therapeutic devices." },
              { icon: Headphones, t: "24/7 Break-Fix Support", d: "Tiered SLA response for critical care, imaging and theatre equipment." },
              { icon: Truck, t: "Spare Parts Supply", d: "Genuine OEM spares, consumables and accessories continuity." },
              { icon: ShieldCheck, t: "Compliance & Audits", d: "Regulator and accreditation-ready equipment registers and reports." },
              { icon: Cpu, t: "Equipment Inventory Systems", d: "CMMS deployment and equipment lifecycle tracking." },
              { icon: BookOpen, t: "Clinical & Technical Training", d: "Operator and biomedical staff capacity building." },
            ].map((c) => (
              <div key={c.t} className="rounded-xl border border-border bg-card p-6">
                <c.icon className="h-8 w-8 text-secondary" />
                <h3 className="mt-3 text-base font-semibold text-primary">{c.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary-foreground">Annual Maintenance Contracts (AMC)</h2>
          <p className="mt-4 text-primary-foreground/85">Structured AMC programs for ICU, imaging, theatre, laboratory and renal departments — protecting equipment uptime and extending operating life.</p>
          <Link to="/contact" className="mt-8 inline-block rounded-md bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground hover:bg-secondary-light">Request an AMC Proposal</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
