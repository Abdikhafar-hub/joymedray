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
  Smile,
  Users,
  BadgeCheck,
  Sparkles,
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
import expertiseOR from "@/assets/expertise-or.png";
import expertiseLab from "@/assets/expertise-lab.png";
import expertiseInfra from "@/assets/expertise-infrastructure.png";
import solDentalVert from "@/assets/solution-dental-vertical.png";
import solIcuNarrow from "@/assets/solution-icu-narrow.png";
import solDental from "@/assets/solution-dental.jpg";
import solOphth from "@/assets/solution-ophthalmology.jpg";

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
        {/* Hero Content */}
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
      <section className="bg-background py-20 lg:py-28" id="core-expertise">
        <div className="container-px mx-auto max-w-[1400px]">

          {/* ─── ROW 1: Heading left + Image & Clinical Excellence right ─── */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-x-14 gap-y-10 items-start">
            <div className="max-w-xl pt-2">
              <SectionEyebrow>Our Core Expertise</SectionEyebrow>
              <h2 className="mt-3 font-display font-extrabold text-primary text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight leading-[1.12]">
                Twelve disciplines,{"\n"}one healthcare technology{" "}
                <span className="text-secondary">partner.</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed text-[0.95rem] max-w-lg">
                From greenfield hospital development to single-equipment service
                contracts, our teams span the full spectrum of clinical, technical
                and infrastructure expertise required to run a modern healthcare
                facility.
              </p>
            </div>
            <div className="rounded-[8px] overflow-hidden shadow-card h-[180px] md:h-[240px] relative group">
              <img src={expertiseOR} alt="Modern hospital operating room" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="relative h-full p-4 md:p-6 flex flex-col justify-between text-white z-10">
                <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-white/10 border border-white/20 text-secondary-light">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-white font-display font-bold text-[0.95rem] md:text-[1.1rem] leading-snug line-clamp-2">Clinical Excellence</h3>
                  <p className="mt-1 text-white/80 text-[0.75rem] md:text-[0.82rem] leading-relaxed line-clamp-2">
                    Solutions designed around patient outcomes and operational safety.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ─── ROW 2: Healthcare Infra (dark) | Diagnostic | Clinical Labs | Wide Image | Critical Care ─── */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_2.4fr] gap-3 md:gap-4">
            {/* Healthcare Infrastructure — dark navy */}
            <div className="rounded-[8px] bg-gradient-to-br from-[oklch(0.27_0.06_255)] to-[oklch(0.22_0.05_255)] text-white p-4 md:p-6 flex flex-col justify-between shadow-card min-h-[170px] md:min-h-[220px]">
              <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-white/10 text-secondary-light">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-white font-display font-bold text-[0.95rem] md:text-[1.05rem] leading-snug line-clamp-2">Healthcare Infrastructure</h3>
                <p className="mt-1 text-white/60 text-[0.75rem] md:text-[0.8rem] leading-relaxed line-clamp-2">
                  Design, build and upgrade of future-ready healthcare facilities.
                </p>
                <Link to="/solutions" className="mt-2 md:mt-3 inline-flex items-center gap-1.5 text-secondary-light text-[0.68rem] md:text-[0.7rem] font-bold uppercase tracking-wider hover:text-white transition">
                  Explore more <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Diagnostic Imaging — white */}
            <div className="rounded-[8px] bg-white border border-border p-4 md:p-6 flex flex-col justify-between shadow-card min-h-[170px] md:min-h-[220px]">
              <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-secondary/10 text-secondary">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-primary text-[0.95rem] md:text-[1.05rem] leading-snug line-clamp-2">Diagnostic Imaging</h3>
                <p className="mt-1 text-muted-foreground text-[0.75rem] md:text-[0.8rem] leading-relaxed line-clamp-2">
                  Advanced imaging solutions for accurate diagnosis.
                </p>
                <Link to="/solutions" className="mt-2 md:mt-3 inline-flex items-center gap-1.5 text-secondary text-[0.68rem] md:text-[0.7rem] font-bold uppercase tracking-wider hover:text-primary transition">
                  Explore more <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Clinical Laboratories — white */}
            <div className="rounded-[8px] bg-white border border-border p-4 md:p-6 flex flex-col justify-between shadow-card min-h-[170px] md:min-h-[220px]">
              <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-secondary/10 text-secondary">
                <FlaskConical className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-primary text-[0.95rem] md:text-[1.05rem] leading-snug line-clamp-2">Clinical Laboratories</h3>
                <p className="mt-1 text-muted-foreground text-[0.75rem] md:text-[0.8rem] leading-relaxed line-clamp-2">
                  End-to-end lab solutions and automation systems.
                </p>
                <Link to="/solutions" className="mt-2 md:mt-3 inline-flex items-center gap-1.5 text-secondary text-[0.68rem] md:text-[0.7rem] font-bold uppercase tracking-wider hover:text-primary transition">
                  Explore more <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Combined Wide Image + Critical Care Card */}
            <div className="rounded-[8px] overflow-hidden shadow-card min-h-[170px] md:min-h-[220px] relative group col-span-2 lg:col-span-1">
              <img src={expertiseLab} alt="Clinical laboratory — Joymedray" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="relative h-full p-4 md:p-6 flex flex-col justify-between text-white z-10 min-h-[170px] md:min-h-[220px]">
                <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-white/10 border border-white/20 text-secondary-light">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-white font-display font-bold text-[0.95rem] md:text-[1.05rem] leading-snug line-clamp-2">Critical Care</h3>
                  <p className="mt-1 text-white/80 text-[0.75rem] md:text-[0.8rem] leading-relaxed line-clamp-2">
                    Life-saving equipment for critical care environments.
                  </p>
                  <Link to="/solutions" className="mt-2 md:mt-3 inline-flex items-center gap-1.5 text-secondary-light text-[0.68rem] md:text-[0.7rem] font-bold uppercase tracking-wider hover:text-white transition">
                    Explore more <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 lg:grid-cols-[2.2fr_1.2fr_1.6fr] gap-3 md:gap-4">
            {/* Combined Image + Dialysis Solutions Card */}
            <div className="rounded-[8px] overflow-hidden shadow-card min-h-[170px] md:min-h-[240px] relative group">
              <img src={expertiseInfra} alt="Hospital infrastructure — Joymedray" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="relative h-full p-4 md:p-6 flex flex-col justify-between text-white z-10 min-h-[170px] md:min-h-[240px]">
                <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-white/10 border border-white/20 text-secondary-light">
                  <Droplets className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-white font-display font-bold text-[0.95rem] md:text-[1.05rem] leading-snug line-clamp-2">Dialysis Solutions</h3>
                  <p className="mt-1 text-white/80 text-[0.75rem] md:text-[0.8rem] leading-relaxed line-clamp-2">
                    Reliable and efficient dialysis equipment and support.
                  </p>
                  <Link to="/solutions" className="mt-2 md:mt-3 inline-flex items-center gap-1.5 text-secondary-light text-[0.68rem] md:text-[0.7rem] font-bold uppercase tracking-wider hover:text-white transition">
                    Explore more <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Biomedical Engineering — GREEN gradient */}
            <div className="rounded-[8px] bg-gradient-to-br from-[oklch(0.50_0.14_153)] to-[oklch(0.42_0.12_153)] text-white p-4 md:p-6 flex flex-col justify-between shadow-card min-h-[170px] md:min-h-[240px]">
              <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-white/15 text-white">
                <Wrench className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-white font-display font-bold text-[0.95rem] md:text-[1.1rem] leading-snug line-clamp-2">Biomedical Engineering</h3>
                <p className="mt-1 text-white/75 text-[0.75rem] md:text-[0.8rem] leading-relaxed line-clamp-2">
                  Expert maintenance, calibration and technical support services.
                </p>
                <Link to="/solutions" className="mt-2 md:mt-3 inline-flex items-center gap-1.5 text-white/90 text-[0.68rem] md:text-[0.7rem] font-bold uppercase tracking-wider hover:text-white transition">
                  Explore more <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Compact Discipline List — right side */}
            <div className="rounded-[8px] bg-white border border-border p-4 md:p-6 shadow-card min-h-[170px] md:min-h-[240px] flex flex-col justify-between col-span-2 lg:col-span-1">
              <div className="grid grid-cols-2 gap-x-3 gap-y-3 md:gap-x-5 md:gap-y-4">
                {[
                  { icon: Wind, label: "Medical Gas Systems" },
                  { icon: Stethoscope, label: "Operating Theatres" },
                  { icon: Layers, label: "Hospital Furniture" },
                  { icon: ShieldCheck, label: "Preventive Maintenance" },
                  { icon: MonitorSmartphone, label: "Healthcare IT" },
                  { icon: GraduationCap, label: "Training & Capacity Building" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="group flex items-center gap-1.5 md:gap-2.5 pb-1.5 md:pb-2.5 border-b-2 border-secondary/25 hover:border-secondary transition cursor-pointer">
                    <div className="h-7 w-7 md:h-8 md:w-8 shrink-0 grid place-items-center rounded-full bg-surface text-secondary group-hover:bg-secondary/10 transition">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <span className="font-display font-semibold text-primary text-[0.7rem] md:text-[0.78rem] leading-tight line-clamp-1">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* HEALTHCARE SOLUTIONS */}
      <section className="bg-white py-20 lg:py-28" id="healthcare-solutions">
        <div className="container-px mx-auto max-w-[1400px]">

          {/* ─── TOP AREA: Intro left + Hero image center + 2x2 cards right ─── */}
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_1fr] gap-x-6 gap-y-10 items-start">

            {/* LEFT — Sticky intro column */}
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionEyebrow>Healthcare Solutions</SectionEyebrow>
              <h2 className="mt-3 font-display font-extrabold text-primary text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight leading-[1.08]">
                End-to-end hospital department{" "}
                <span className="text-secondary">solutions.</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed text-[0.88rem] max-w-[200px]">
                From planning to execution and lifecycle support, we design and deliver future-ready healthcare departments that enhance clinical outcomes and operational efficiency.
              </p>
              <Link
                to="/solutions"
                className="mt-8 inline-flex items-center gap-1.5 text-secondary text-[0.72rem] font-bold uppercase tracking-[0.18em] hover:text-primary transition"
              >
                View all solutions <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* CENTER — Combined Operating Theatre Image + Text Overlay */}
            <div className="rounded-[10px] overflow-hidden shadow-card h-[320px] lg:h-[360px] relative group">
              <img
                src={solOr}
                alt="Modern operating theatre — Joymedray"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
              <div className="relative h-full p-6 flex flex-col justify-between text-white z-10">
                <div className="h-11 w-11 shrink-0 grid place-items-center rounded-[8px] bg-white/10 border border-white/20 text-secondary-light">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-white font-display font-bold text-[1.05rem] leading-snug">Operating Theatre Solutions</h3>
                  <p className="mt-1.5 text-white/80 text-[0.8rem] leading-relaxed">
                    Complete theatre setup, surgical lights, pendants, tables, anaesthesia and monitoring systems.
                  </p>
                  <Link to="/solutions" className="mt-3 inline-flex items-center gap-1.5 text-secondary-light text-[0.7rem] font-bold uppercase tracking-wider hover:text-white transition">
                    Explore more <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT — 2x2 white solution cards */}
            <div className="grid grid-cols-2 gap-4">
              {/* Diagnostic Imaging */}
              <div className="rounded-[10px] bg-white border border-border p-5 shadow-card flex flex-col justify-between min-h-[170px]">
                <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-secondary/10 text-secondary">
                  <Activity className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-primary text-[0.95rem] leading-snug">Diagnostic Imaging</h3>
                  <p className="mt-1 text-muted-foreground text-[0.78rem] leading-relaxed">
                    Advanced imaging systems for accurate diagnosis and clinical excellence.
                  </p>
                  <Link to="/solutions" className="mt-2 inline-flex items-center gap-1.5 text-secondary text-[0.68rem] font-bold uppercase tracking-wider hover:text-primary transition">
                    Explore more <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              {/* Clinical Laboratory */}
              <div className="rounded-[10px] bg-white border border-border p-5 shadow-card flex flex-col justify-between min-h-[170px]">
                <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-secondary/10 text-secondary">
                  <FlaskConical className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-primary text-[0.95rem] leading-snug">Clinical Laboratory</h3>
                  <p className="mt-1 text-muted-foreground text-[0.78rem] leading-relaxed">
                    Complete laboratory solutions for modern healthcare facilities.
                  </p>
                  <Link to="/solutions" className="mt-2 inline-flex items-center gap-1.5 text-secondary text-[0.68rem] font-bold uppercase tracking-wider hover:text-primary transition">
                    Explore more <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              {/* ICU & Critical Care */}
              <div className="rounded-[10px] bg-white border border-border p-5 shadow-card flex flex-col justify-between min-h-[170px]">
                <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-secondary/10 text-secondary">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-primary text-[0.95rem] leading-snug">ICU & Critical Care</h3>
                  <p className="mt-1 text-muted-foreground text-[0.78rem] leading-relaxed">
                    Intensive care solutions with advanced life support and monitoring.
                  </p>
                  <Link to="/solutions" className="mt-2 inline-flex items-center gap-1.5 text-secondary text-[0.68rem] font-bold uppercase tracking-wider hover:text-primary transition">
                    Explore more <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              {/* Dialysis Centre */}
              <div className="rounded-[10px] bg-white border border-border p-5 shadow-card flex flex-col justify-between min-h-[170px]">
                <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-secondary/10 text-secondary">
                  <Droplets className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-primary text-[0.95rem] leading-snug">Dialysis Centre</h3>
                  <p className="mt-1 text-muted-foreground text-[0.78rem] leading-relaxed">
                    End-to-end dialysis center setup and equipment support.
                  </p>
                  <Link to="/solutions" className="mt-2 inline-flex items-center gap-1.5 text-secondary text-[0.68rem] font-bold uppercase tracking-wider hover:text-primary transition">
                    Explore more <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ─── LOWER ROW: Dental overlay | Ophthalmology overlay | Green CTA corridor overlay ─── */}
          <div className="mt-20 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr] gap-4">

            {/* Combined Dental Clinic Card */}
            <div className="rounded-[10px] overflow-hidden shadow-card min-h-[320px] relative group">
              <img
                src={solDentalVert}
                alt="Modern dental clinic — Joymedray"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
              <div className="relative h-full p-6 flex flex-col justify-between text-white z-10 min-h-[320px]">
                <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-white/10 border border-white/20 text-secondary-light">
                  <Smile className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-white font-display font-bold text-[1.05rem] leading-snug">Dental Clinic</h3>
                  <p className="mt-1.5 text-white/80 text-[0.8rem] leading-relaxed">
                    Complete dental setup with chairs, instruments and sterilization solutions.
                  </p>
                  <Link to="/solutions" className="mt-3 inline-flex items-center gap-1.5 text-secondary-light text-[0.7rem] font-bold uppercase tracking-wider hover:text-white transition">
                    Explore more <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Combined Ophthalmology Centre Card */}
            <div className="rounded-[10px] overflow-hidden shadow-card min-h-[320px] relative group">
              <img
                src={solOphth}
                alt="Ophthalmology center — Joymedray"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
              <div className="relative h-full p-6 flex flex-col justify-between text-white z-10 min-h-[320px]">
                <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-white/10 border border-white/20 text-secondary-light">
                  <Eye className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-white font-display font-bold text-[1.05rem] leading-snug">Ophthalmology Centre</h3>
                  <p className="mt-1.5 text-white/80 text-[0.8rem] leading-relaxed">
                    Advanced ophthalmic devices for diagnostics and surgical procedures.
                  </p>
                  <Link to="/solutions" className="mt-3 inline-flex items-center gap-1.5 text-secondary-light text-[0.7rem] font-bold uppercase tracking-wider hover:text-white transition">
                    Explore more <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Combined Green CTA & Corridor Image Card */}
            <div className="rounded-[10px] overflow-hidden shadow-card min-h-[320px] relative group sm:col-span-2 lg:col-span-1">
              <img
                src={solIcuNarrow}
                alt="Hospital ICU corridor — Joymedray"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.30_0.08_153/0.95)] via-[oklch(0.35_0.10_153/0.85)] to-[oklch(0.45_0.12_153/0.60)]" />
              <div className="relative h-full p-7 flex flex-col justify-between text-white z-10 min-h-[320px]">
                <div className="h-10 w-10 grid place-items-center rounded-[8px] bg-white/15 text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-white font-display font-bold text-xl leading-snug">
                    Need a complete department setup?
                  </h3>
                  <p className="mt-2 text-white/80 text-[0.82rem] leading-relaxed">
                    Talk to our biomedical team for customized solutions.
                  </p>
                  <Link
                    to="/contact"
                    className="mt-5 inline-flex items-center gap-2 rounded-[6px] bg-white text-primary px-5 py-2.5 text-[0.78rem] font-bold hover:bg-white/95 transition shadow-card"
                  >
                    Talk to an Expert <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ─── BOTTOM TRUST STRIP ─── */}
          <div className="mt-10 rounded-[10px] bg-surface border border-border shadow-card">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {[
                { icon: BadgeCheck, title: "Quality & Compliance", desc: "ISO certified & NABL compliant solutions." },
                { icon: Wrench, title: "End-to-End Support", desc: "From design to maintenance and upgrades." },
                { icon: Users, title: "Expert Team", desc: "Biomedical engineers with domain expertise." },
                { icon: Headphones, title: "After-Sales Service", desc: "Reliable AMC and lifecycle support." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-5 flex items-start gap-3">
                  <div className="h-9 w-9 shrink-0 grid place-items-center rounded-full bg-secondary/10 text-secondary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-primary text-[0.85rem] leading-snug">{title}</h4>
                    <p className="mt-0.5 text-muted-foreground text-[0.75rem] leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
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
      className={`inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.22em] ${inverse ? "text-secondary-light" : "text-secondary"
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
