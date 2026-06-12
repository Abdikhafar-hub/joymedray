import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { MapPin, ArrowRight } from "lucide-react";
import projHospital from "@/assets/project-hospital.jpg";
import projLab from "@/assets/project-lab.jpg";
import projRadiology from "@/assets/project-radiology.jpg";
import solOr from "@/assets/solution-or.jpg";
import solDialysis from "@/assets/solution-dialysis.jpg";
import solIcu from "@/assets/solution-icu.jpg";

const PROJECTS = [
  { img: projHospital, title: "200-bed County Referral Hospital", loc: "Western Kenya", year: "2024", tag: "Greenfield Hospital", desc: "Full equipping of inpatient wards, theatres, NBU, laboratory and pharmacy for a new county referral hospital." },
  { img: projRadiology, title: "Diagnostic Imaging Center", loc: "Nairobi, Kenya", year: "2024", tag: "Imaging", desc: "Turnkey supply and installation of CT, digital X-Ray and ultrasound with PACS integration." },
  { img: projLab, title: "Regional Laboratory Upgrade", loc: "Kampala, Uganda", year: "2023", tag: "Laboratory", desc: "Chemistry, hematology and immunoassay platforms with LIS and cold-chain rollout." },
  { img: solOr, title: "Modular Operating Theatre Suite", loc: "Mombasa, Kenya", year: "2023", tag: "Surgical", desc: "Two-theatre modular OR suite with laminar airflow, pendants and anesthesia workstations." },
  { img: solDialysis, title: "10-Station Dialysis Center", loc: "Kigali, Rwanda", year: "2023", tag: "Renal", desc: "Hemodialysis machines, RO water plant and full clinic fit-out for a private dialysis chain." },
  { img: solIcu, title: "12-bed ICU Build-Out", loc: "Eldoret, Kenya", year: "2022", tag: "Critical Care", desc: "ICU ventilators, multi-parameter monitors, central station and bed systems." },
];

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Hospital Projects & Case Studies | Joymedray Ltd" },
      { name: "description", content: "Selected hospital, ICU, theatre, laboratory and dialysis projects delivered by Joymedray across Kenya and East Africa." },
      { property: "og:title", content: "Projects — Joymedray Ltd" },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Projects"
        title="Hospital projects delivered across Africa"
        intro="A selection of healthcare infrastructure deployments — from greenfield hospitals to single-department upgrades."
        image={projHospital}
        crumbs={[{ label: "Projects" }]}
      />
      <section className="bg-surface py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {PROJECTS.map((p) => (
            <article key={p.title} className="overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.title} className="h-full w-full object-cover" loading="lazy" width={1280} height={800} />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="rounded bg-secondary/10 px-2 py-0.5 font-semibold uppercase tracking-wider text-secondary">{p.tag}</span>
                  <span>{p.year}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-primary">{p.title}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" />{p.loc}</p>
                <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-3xl px-4 text-center">
          <p className="text-muted-foreground">Have a project in planning? Let's discuss your scope.</p>
          <Link to="/request-quotation" className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-light">
            Start a project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
