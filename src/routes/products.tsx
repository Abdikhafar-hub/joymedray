import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { whatsappLink } from "@/lib/site";
import { MessageCircle, FileText } from "lucide-react";
import pMonitor from "@/assets/product-monitor.jpg";
import pAnesthesia from "@/assets/product-anesthesia.jpg";
import pUltrasound from "@/assets/product-ultrasound.jpg";
import pDialysis from "@/assets/product-dialysis.jpg";
import pXray from "@/assets/product-xray.jpg";
import pVent from "@/assets/product-ventilator.jpg";
import heroRad from "@/assets/hero-radiology.jpg";

const CATEGORIES = [
  "All", "Diagnostic Imaging", "Critical Care", "Surgical", "Renal", "Laboratory", "Maternal & Neonatal", "Cardiology",
];

const PRODUCTS = [
  { img: pMonitor, name: "Multi-Parameter Patient Monitor — Aurelis MP-7", cat: "Critical Care", spec: "ECG · SpO2 · NIBP · TEMP · Capnography · 15\" touchscreen" },
  { img: pVent, name: "ICU Ventilator — Aurelis V-Pro 80", cat: "Critical Care", spec: "Adult / pediatric / neonatal, full waveform display, integrated nebulizer" },
  { img: pAnesthesia, name: "Anesthesia Workstation — Nordic A-Stat 60", cat: "Surgical", spec: "Electronic gas mixer · 15\" display · integrated ventilator" },
  { img: pUltrasound, name: "Color Doppler Ultrasound — Helixon U7", cat: "Diagnostic Imaging", spec: "4-probe, abdominal · cardiac · OB · vascular packages" },
  { img: pXray, name: "Digital Radiography System — Helixon DR-Pro", cat: "Diagnostic Imaging", spec: "65kW HF generator · wireless flat panel · auto-positioning" },
  { img: pDialysis, name: "Hemodialysis Machine — RenalLine HD-9", cat: "Renal", spec: "Single-patient, dual-pump, bicarbonate, online conductivity monitoring" },
];

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Medical Equipment & Products | Joymedray Ltd" },
      { name: "description", content: "Explore the Joymedray medical equipment portfolio across imaging, critical care, surgical, renal, laboratory and maternal categories. Request quotation — no online pricing." },
      { property: "og:title", content: "Medical Equipment Catalog — Joymedray Ltd" },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Equipment Portfolio"
        title="Medical equipment & hospital technology"
        intro="A representative selection from our equipment portfolio. Joymedray does not publish pricing — all enquiries are scoped to project specification and current OEM availability."
        image={heroRad}
        crumbs={[{ label: "Products" }]}
      />

      <section className="bg-background py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button key={c} className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-primary hover:border-secondary hover:text-secondary">
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface pb-16 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <article key={p.name} className="overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover" width={1280} height={800} />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-secondary">{p.cat}</span>
                  <h3 className="mt-2 text-base font-semibold text-primary">{p.name}</h3>
                  <p className="mt-2 text-xs text-muted-foreground">{p.spec}</p>
                  <div className="mt-4 flex gap-2">
                    <Link to="/request-quotation" className="inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-light">
                      <FileText className="h-3.5 w-3.5" /> Request Price
                    </Link>
                    <a
                      href={whatsappLink(`Hello Joymedray, I'd like more info on ${p.name}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-md border border-secondary bg-background px-3 py-2 text-xs font-semibold text-secondary hover:bg-surface"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
