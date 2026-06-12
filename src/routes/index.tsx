import { Link } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Truck,
  Boxes,
  Tag,
  Headphones,
  Award,
  Stethoscope,
  Activity,
  FlaskConical,
  HeartPulse,
  Droplets,
  Microscope,
  Building2,
  Wind,
  MonitorSmartphone,
  Wrench,
  GraduationCap,
  Layers,
  ShieldCheck,
  Hospital,
  Eye,
  Bluetooth,
  MessageCircle,
  FileText,
  ChevronRight,
} from "lucide-react";

import { SiteLayout } from "@/components/site/SiteLayout";
import { whatsappLink } from "@/lib/site";

import heroImg from "@/assets/hero-radiology.jpg";
import solOr from "@/assets/solution-or.jpg";
import solIcu from "@/assets/solution-icu.jpg";
import solLab from "@/assets/solution-lab.jpg";
import solDialysis from "@/assets/solution-dialysis.jpg";
import solBiomed from "@/assets/solution-biomed.jpg";
import ctaCorridor from "@/assets/cta-corridor.jpg";
import pMonitor from "@/assets/product-monitor.jpg";
import pAnesthesia from "@/assets/product-anesthesia.jpg";
import pUltrasound from "@/assets/product-ultrasound.jpg";
import pDialysis from "@/assets/product-dialysis.jpg";
import pXray from "@/assets/product-xray.jpg";
import pVent from "@/assets/product-ventilator.jpg";
import projHospital from "@/assets/project-hospital.jpg";
import projLab from "@/assets/project-lab.jpg";
import projRadiology from "@/assets/project-radiology.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Joymedray Ltd | Healthcare Technology & Hospital Infrastructure Partner in Kenya & Africa" },
      {
        name: "description",
        content:
          "Joymedray Ltd delivers medical equipment, hospital infrastructure, diagnostic imaging, laboratory, ICU, dialysis and biomedical engineering solutions across Kenya and Africa.",
      },
      { property: "og:title", content: "Joymedray Ltd | Healthcare Technology Partner — Kenya & Africa" },
      {
        property: "og:description",
        content:
          "End-to-end hospital solutions: medical equipment supply, installation, commissioning and biomedical engineering across East Africa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Joymedray Ltd | Healthcare Technology Partner" },
      {
        name: "twitter:description",
        content:
          "Medical equipment, hospital infrastructure and biomedical engineering across Kenya and Africa.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

/* -------------------------------- Data -------------------------------- */

const FEATURES = [
  { icon: Truck, title: "Deliver", text: "Nationwide logistics, installation & commissioning" },
  { icon: Boxes, title: "Inventory", text: "Deep local stock across 100+ technology categories" },
  { icon: Tag, title: "Pricing", text: "Internationally competitive procurement pricing" },
  { icon: Headphones, title: "Support", text: "Certified biomedical engineering support 24/7" },
  { icon: Award, title: "Experience", text: "Trusted by 500+ healthcare facilities across Africa" },
];

const STATS = [
  { value: "5,000+", label: "Medical Products" },
  { value: "500+", label: "Healthcare Facilities Supported" },
  { value: "47+", label: "Counties Served" },
  { value: "25+", label: "Global Manufacturing Partners" },
  { value: "100+", label: "Technology Categories" },
  { value: "24/7", label: "Technical Support" },
];

const EXPERTISE = [
  { icon: Building2, label: "Healthcare Infrastructure" },
  { icon: Activity, label: "Diagnostic Imaging" },
  { icon: FlaskConical, label: "Clinical Laboratories" },
  { icon: HeartPulse, label: "Critical Care" },
  { icon: Droplets, label: "Dialysis Solutions" },
  { icon: Wrench, label: "Biomedical Engineering" },
  { icon: Wind, label: "Medical Gas Systems" },
  { icon: Stethoscope, label: "Operating Theatres" },
  { icon: Layers, label: "Hospital Furniture" },
  { icon: MonitorSmartphone, label: "Healthcare IT" },
  { icon: ShieldCheck, label: "Preventive Maintenance" },
  { icon: GraduationCap, label: "Training & Capacity Building" },
];

const SOLUTIONS = [
  { title: "Radiology Department", desc: "CT, MRI, DR, ultrasound & PACS deployment", img: projRadiology },
  { title: "Clinical Laboratory", desc: "Chemistry, hematology, molecular & blood bank", img: solLab },
  { title: "Operating Theatre", desc: "Tables, lights, pendants, anesthesia, endoscopy", img: solOr },
  { title: "ICU & Critical Care", desc: "Ventilators, monitors, infusion & central stations", img: solIcu },
  { title: "Dialysis Centre", desc: "Hemodialysis, water treatment & infrastructure", img: solDialysis },
  { title: "Cardiac Centre", desc: "Cath lab, echocardiography & cardiac monitoring", img: pMonitor },
  { title: "Dental Clinic", desc: "Chairs, CBCT, OPG and dental laboratory setup", img: pUltrasound },
  { title: "Ophthalmology Centre", desc: "OCT, slit lamps, refraction & surgical ophthalmology", img: pXray },
  { title: "Hospital Expansion", desc: "Greenfield and brownfield hospital development", img: projHospital },
  { title: "Medical Gas Infrastructure", desc: "Oxygen plants, pipelines, vacuum & monitoring", img: solBiomed },
  { title: "Smart Hospital Systems", desc: "HIS, RIS, PACS, nurse call & telemedicine", img: projLab },
  { title: "Biomedical Engineering", desc: "PPM, calibration, audits & lifecycle management", img: solBiomed },
];

const PARTNERS = [
  "AETHERMED",
  "NORDIC IMAGING",
  "VASCOR",
  "PRIMACARE",
  "MERIDIA LABS",
  "ORIONMED",
  "SUNVAULT",
  "HELIXBIO",
  "QUANTA DX",
  "CARENEXT",
];

const TRENDING = [
  { name: "Multi-Parameter Patient Monitor", cat: "Patient Monitoring", img: pMonitor },
  { name: "Anesthesia Workstation A-Series", cat: "Operating Theatre", img: pAnesthesia },
  { name: "Color Doppler Ultrasound", cat: "Diagnostic Imaging", img: pUltrasound },
  { name: "Hemodialysis Machine HD-Pro", cat: "Dialysis", img: pDialysis },
  { name: "Digital Radiography System", cat: "Diagnostic Imaging", img: pXray },
  { name: "ICU Ventilator V-Series", cat: "Critical Care", img: pVent },
];

const PROJECTS = [
  {
    title: "County Referral Hospital — ICU Expansion",
    location: "Kenya · Rift Valley",
    img: projHospital,
    desc: "Designed and equipped a 24-bed adult ICU and 8-bed HDU including ventilators, central monitoring and medical gas pipelines.",
  },
  {
    title: "Teaching Hospital — Laboratory Modernization",
    location: "Kenya · Western",
    img: projLab,
    desc: "Full chemistry, hematology, immunology and microbiology line replacement with LIMS integration and biosafety upgrades.",
  },
  {
    title: "National Radiology Upgrade Program",
    location: "East Africa · Multi-site",
    img: projRadiology,
    desc: "Rollout of DR, CT and PACS across 12 referral facilities including commissioning, training and 3-year service contracts.",
  },
];

/* -------------------------------- Page -------------------------------- */

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative isolate text-white overflow-hidden">
        <img
          src={heroImg}
          alt="Modern hospital radiology suite with CT scanner — Joymedray installation"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-primary/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.55_0.13_153/0.18),transparent_55%)]" />

        <div className="relative container-px mx-auto max-w-[1400px] py-24 lg:py-36">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary-light" />
            Global Healthcare Technology Partner
          </span>
          <h1 className="mt-6 max-w-4xl text-white font-display font-extrabold text-4xl sm:text-5xl lg:text-7xl leading-[1.05] tracking-tight">
            Advancing healthcare through
            <span className="block text-secondary-light">world-class medical technology.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
            Joymedray delivers end-to-end hospital solutions — medical equipment, biomedical
            engineering, diagnostic technology and healthcare infrastructure — to governments,
            hospitals and donor programs across Kenya and Africa.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 rounded-md bg-secondary text-secondary-foreground px-6 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-secondary-light transition shadow-elevated"
            >
              Explore Solutions <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/request-quotation"
              className="inline-flex items-center gap-2 rounded-md bg-white/10 border border-white/30 text-white px-6 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-primary transition"
            >
              Request Quotation
            </Link>
          </div>

          {/* Floating feature card */}
          <div className="hidden md:block mt-20" />
        </div>

        {/* Feature card overlapping hero on desktop */}
        <div className="relative container-px mx-auto max-w-[1400px]">
          <div className="md:absolute md:left-1/2 md:-translate-x-1/2 md:-bottom-16 w-full">
            <div className="bg-card text-card-foreground rounded-md shadow-elevated border-t-4 border-secondary grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <div key={title} className="p-6 text-center">
                  <div className="mx-auto h-12 w-12 grid place-items-center rounded-full bg-secondary/10 text-secondary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-3 font-display font-bold text-primary text-lg">{title}</h3>
                  <p className="mt-1.5 text-xs text-muted-foreground leading-snug">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="md:h-20" />

      {/* CORE EXPERTISE */}
      <section className="bg-background py-20">
        <div className="container-px mx-auto max-w-[1400px]">
          <SectionEyebrow>Our Core Expertise</SectionEyebrow>
          <SectionHeading>
            Twelve disciplines, one healthcare technology partner.
          </SectionHeading>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            From greenfield hospital development to single-equipment service contracts, our teams
            span the full spectrum of clinical, technical and infrastructure expertise required to
            run a modern healthcare facility.
          </p>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {EXPERTISE.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="group bg-surface rounded-md border border-border p-5 flex items-center gap-4 hover:border-secondary hover:bg-background hover:shadow-card transition"
              >
                <div className="h-11 w-11 shrink-0 grid place-items-center rounded-md bg-primary text-primary-foreground group-hover:bg-secondary transition">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-display font-semibold text-primary text-[0.95rem] leading-snug">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HEALTHCARE SOLUTIONS */}
      <section className="bg-surface py-20">
        <div className="container-px mx-auto max-w-[1400px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionEyebrow>Healthcare Solutions</SectionEyebrow>
              <SectionHeading>End-to-end hospital department solutions.</SectionHeading>
            </div>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-secondary hover:text-primary transition"
            >
              View all solutions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLUTIONS.map((s) => (
              <Link
                to="/solutions"
                key={s.title}
                className="group relative h-72 rounded-md overflow-hidden bg-primary shadow-card"
              >
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <h3 className="text-white font-display font-bold text-xl tracking-tight">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-white/80 max-w-xs">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary-light">
                    Enquire now <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY / STATS */}
      <section className="relative bg-background py-20">
        <div className="container-px mx-auto max-w-[1400px]">
          <SectionEyebrow>Why Leading Institutions Choose Joymedray</SectionEyebrow>
          <SectionHeading>Scale, capability and trust — at every level of care.</SectionHeading>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-6 gap-px bg-border rounded-md overflow-hidden border border-border">
            {STATS.map((s) => (
              <div key={s.label} className="bg-background p-6 text-center">
                <div className="font-display font-extrabold text-primary text-3xl lg:text-4xl tracking-tight">
                  {s.value}
                </div>
                <div className="mt-2 text-[0.72rem] font-semibold uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="bg-surface py-16">
        <div className="container-px mx-auto max-w-[1400px]">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <SectionEyebrow>Our Manufacturing Partners</SectionEyebrow>
              <SectionHeading>25+ global technology partners.</SectionHeading>
            </div>
            <Link
              to="/manufacturers"
              className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-secondary hover:text-primary transition"
            >
              View all manufacturers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {PARTNERS.map((p) => (
              <div
                key={p}
                className="h-24 grid place-items-center rounded-md bg-background border border-border hover:border-secondary hover:shadow-card transition"
              >
                <span className="font-display font-extrabold text-primary tracking-[0.18em] text-sm">
                  {p}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      <section className="bg-background py-20">
        <div className="container-px mx-auto max-w-[1400px]">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <SectionEyebrow>What's New</SectionEyebrow>
              <SectionHeading>Trending medical technology.</SectionHeading>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-secondary hover:text-primary transition"
            >
              View all products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRENDING.map((p) => (
              <article
                key={p.name}
                className="group bg-card border border-border rounded-md overflow-hidden shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition"
              >
                <div className="aspect-[4/3] bg-surface overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 border-t border-border">
                  <p className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary">
                    {p.cat}
                  </p>
                  <h3 className="mt-1.5 font-display font-bold text-primary text-lg leading-snug">
                    {p.name}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                      to="/request-quotation"
                      className="inline-flex items-center gap-1.5 rounded-sm bg-primary text-primary-foreground px-3 py-2 text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition"
                    >
                      <FileText className="h-3.5 w-3.5" /> Request Price
                    </Link>
                    <a
                      href={whatsappLink(`Hello Joymedray, I'd like more information about: ${p.name}`)}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-[oklch(0.66_0.17_152)] text-white px-3 py-2 text-xs font-bold uppercase tracking-wider hover:opacity-90 transition"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-2 text-xs font-bold uppercase tracking-wider text-foreground hover:border-secondary hover:text-secondary transition"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-surface py-20">
        <div className="container-px mx-auto max-w-[1400px]">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <SectionEyebrow>Selected Healthcare Projects</SectionEyebrow>
              <SectionHeading>Hospital infrastructure, delivered.</SectionHeading>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-secondary hover:text-primary transition"
            >
              View all projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROJECTS.map((p) => (
              <article
                key={p.title}
                className="bg-card border border-border rounded-md overflow-hidden shadow-card hover:shadow-elevated transition"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="p-6">
                  <p className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary">
                    {p.location}
                  </p>
                  <h3 className="mt-2 font-display font-bold text-primary text-xl leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  <Link
                    to="/projects"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-secondary transition"
                  >
                    Read case study <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="relative isolate overflow-hidden bg-primary text-white">
        <img
          src={ctaCorridor}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70" />
        <div className="relative container-px mx-auto max-w-[1400px] py-20 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div>
            <SectionEyebrow inverse>Plan your healthcare project with Joymedray</SectionEyebrow>
            <h2 className="mt-4 text-white font-display font-extrabold text-3xl lg:text-5xl tracking-tight max-w-2xl">
              From a single device to an entire hospital — we design, equip and support.
            </h2>
            <p className="mt-5 text-white/80 max-w-2xl">
              Speak with our healthcare technology consultants. We respond to every quotation
              request within one business day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              to="/request-quotation"
              className="inline-flex items-center gap-2 rounded-md bg-secondary text-secondary-foreground px-6 py-4 text-sm font-bold uppercase tracking-wider hover:bg-secondary-light transition shadow-elevated"
            >
              Request Quotation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-white/10 border border-white/30 text-white px-6 py-4 text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-primary transition"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

/* -------------------------- Section primitives -------------------------- */

function SectionEyebrow({ children, inverse = false }: { children: React.ReactNode; inverse?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.22em] ${
        inverse ? "text-secondary-light" : "text-secondary"
      }`}
    >
      <span className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-3 font-display font-extrabold text-primary text-3xl sm:text-4xl lg:text-5xl tracking-tight max-w-3xl leading-[1.1]">
      {children}
    </h2>
  );
}
