import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SITE } from "@/lib/site";
import { CheckCircle2, Target, Eye, Award, Globe2, Users, Wrench, Building2 } from "lucide-react";
import aboutHospital from "@/assets/about-hospital.jpg";
import aboutWarehouse from "@/assets/about-warehouse.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Joymedray Ltd | Healthcare Technology Partner in Kenya & Africa" },
      { name: "description", content: "Joymedray Ltd is a Kenyan healthcare technology company supplying medical equipment, hospital infrastructure and biomedical engineering services across Africa." },
      { property: "og:title", content: "About Joymedray Ltd" },
      { property: "og:description", content: "Our company, capabilities and mission to advance healthcare infrastructure across Africa." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Us"
        title="Building the backbone of modern African healthcare"
        intro={`${SITE.legalName} partners with governments, hospitals, faith-based health systems and donor programs to design, supply, install and service healthcare infrastructure at every level of care.`}
        image={aboutHospital}
        crumbs={[{ label: "About" }]}
      />

      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Who we are</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">A trusted healthcare technology partner</h2>
            <div className="mt-6 space-y-4 text-base text-muted-foreground">
              <p>
                Joymedray Ltd is a Nairobi-headquartered medical equipment, hospital infrastructure and biomedical engineering company serving public, private and faith-based healthcare providers across East and Central Africa.
              </p>
              <p>
                We work with hospital developers, county governments, ministries of health, donor agencies and private investors to plan, supply, install and maintain complete healthcare environments — from a single ultrasound to a full 200-bed hospital fit-out.
              </p>
              <p>
                Our engineers, project managers and clinical specialists translate global technology into locally serviceable, regulator-compliant solutions designed for the realities of African healthcare delivery.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src={aboutWarehouse}
              alt="Joymedray engineers preparing medical equipment for hospital deployment"
              className="rounded-2xl shadow-[var(--shadow-elevated)]"
              loading="lazy"
              width={1280}
              height={800}
            />
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { icon: Target, title: "Our Mission", body: "Equip every level of African healthcare with reliable, compliant and locally serviceable medical technology." },
            { icon: Eye, title: "Our Vision", body: "To be Africa's most trusted partner for healthcare infrastructure and biomedical engineering." },
            { icon: Award, title: "Our Promise", body: "Honest specifications. Real maintenance. Transparent procurement. Equipment that stays in service." },
          ].map((b) => (
            <div key={b.title} className="rounded-2xl bg-card p-8 shadow-[var(--shadow-card)]">
              <b.icon className="h-10 w-10 text-secondary" />
              <h3 className="mt-4 text-xl font-semibold text-primary">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">What we deliver</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">An end-to-end capability stack</h2>
            <p className="mt-4 text-muted-foreground">From feasibility studies to 24/7 biomedical response, our teams support hospital projects across their full lifecycle.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Building2, t: "Hospital Project Delivery", d: "Greenfield hospitals, ICU build-outs, OR suites, dialysis centers." },
              { icon: Wrench, t: "Biomedical Engineering", d: "Installation, calibration, AMC, spare parts and break-fix response." },
              { icon: Users, t: "Clinical Training", d: "Operator training, accreditation support and tele-mentoring." },
              { icon: Globe2, t: "Regional Supply Chain", d: "Logistics across Kenya, Uganda, Tanzania, Rwanda and beyond." },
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

      <section className="bg-primary py-16 text-primary-foreground lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-light">Why partners choose us</p>
              <h2 className="mt-3 text-3xl font-bold text-primary-foreground sm:text-4xl">Capacity, compliance and continuity.</h2>
              <p className="mt-4 text-primary-foreground/80">We combine global manufacturer relationships with deep local execution, so that what gets specified actually gets installed, commissioned and serviced.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                "Pre-qualified supplier across multiple government tenders",
                "Authorized distribution from leading global OEMs",
                "In-house biomedical engineering team",
                "Spare parts and consumables continuity",
                "Compliant with PPDA and donor procurement frameworks",
                "Decade of multi-country hospital deployments",
              ].map((x) => (
                <li key={x} className="flex items-start gap-2 text-sm text-primary-foreground/90">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary-light" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">Talk to our team</h2>
          <p className="mt-3 text-muted-foreground">Whether you're planning a single department or a national rollout, we'll help you specify, source and sustain the right technology.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-light">Contact Us</Link>
            <Link to="/request-quotation" className="rounded-md border border-primary bg-background px-6 py-3 text-sm font-semibold text-primary hover:bg-surface">Request a Quotation</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
