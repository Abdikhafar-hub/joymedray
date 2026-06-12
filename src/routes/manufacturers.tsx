import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Handshake, ShieldCheck, Wrench, Globe2 } from "lucide-react";
import img from "@/assets/about-warehouse.jpg";

const PARTNERS = [
  "Aurelis Medical Systems", "Helixon Imaging", "Vitalcare Diagnostics", "Nordic Surgical",
  "BioReact Laboratories", "OxyPlant Industries", "DentaTech Global", "OptiVue Ophthalmics",
  "RenalLine Systems", "CardioPro Devices", "Sterilumen Infection Control", "MedFurnish",
  "PulseFlow Anesthesia", "InfantCare Neonatal", "ProRehab Physio", "CleanAir Hospital HVAC",
];

export const Route = createFileRoute("/manufacturers")({
  head: () => ({
    meta: [
      { title: "Manufacturer Partners | Joymedray Ltd" },
      { name: "description", content: "Joymedray distributes and services medical technology from leading global manufacturers across imaging, surgical, critical care, renal, laboratory and dental." },
      { property: "og:title", content: "Manufacturer Partners — Joymedray Ltd" },
      { property: "og:url", content: "/manufacturers" },
    ],
    links: [{ rel: "canonical", href: "/manufacturers" }],
  }),
  component: ManufacturersPage,
});

function ManufacturersPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Manufacturers"
        title="Global partners. Local execution."
        intro="We partner with leading OEMs across imaging, surgical, critical care, renal, laboratory and infrastructure categories — bringing world-class technology to African hospitals with locally-based service teams."
        image={img}
        crumbs={[{ label: "Manufacturers" }]}
      />
      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Handshake, t: "Authorized Distribution", d: "Direct OEM authorization for service, parts and warranty." },
            { icon: ShieldCheck, t: "Regulatory Compliance", d: "KEBS, PPB, FDA/CE-marked equipment, documented supply chain." },
            { icon: Wrench, t: "OEM-Trained Engineers", d: "In-house biomedical team trained by partner manufacturers." },
            { icon: Globe2, t: "Regional Coverage", d: "Service capability across Kenya, Uganda, Tanzania, Rwanda, Ethiopia." },
          ].map((b) => (
            <div key={b.t} className="rounded-xl border border-border bg-card p-6">
              <b.icon className="h-8 w-8 text-secondary" />
              <h3 className="mt-3 text-base font-semibold text-primary">{b.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Selected partners</h2>
          <p className="mt-2 text-sm text-muted-foreground">A representative list of OEMs and category partners we work with. Manufacturer names are illustrative and may be replaced with verified principals.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {PARTNERS.map((p) => (
              <div key={p} className="flex h-20 items-center justify-center rounded-lg border border-border bg-card px-4 text-center text-sm font-semibold text-primary">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
