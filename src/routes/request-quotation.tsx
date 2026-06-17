import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SOLUTIONS } from "@/lib/solutions";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import img from "@/assets/about-warehouse.jpg";
import { z } from "zod";

const quotationSearchSchema = z.object({
  product: z.string().optional().catch(""),
});

export const Route = createFileRoute("/request-quotation")({
  validateSearch: (search) => quotationSearchSchema.parse(search),
  head: () => ({
    meta: [
      { title: "Request a Quotation | Joymedray Ltd" },
      { name: "description", content: "Request a detailed quotation for medical equipment, hospital infrastructure or biomedical engineering services from Joymedray." },
      { property: "og:title", content: "Request a Quotation — Joymedray Ltd" },
      { property: "og:url", content: "/request-quotation" },
    ],
    links: [{ rel: "canonical", href: "/request-quotation" }],
  }),
  component: QuotationPage,
});

function QuotationPage() {
  const { product } = Route.useSearch();
  const [sent, setSent] = useState(false);
  const [scope, setScope] = useState(product ? `Inquiry for: ${product}` : "");
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Request a Quotation"
        title="Tell us what you're planning. We'll respond with a tailored proposal."
        intro="Provide as much detail as possible — equipment, capacity, site readiness and timelines. Our project team will respond within one business day."
        image={img}
        crumbs={[{ label: "Request Quotation" }]}
      />
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {sent ? (
            <div className="rounded-2xl border border-secondary bg-secondary/10 p-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-secondary" />
              <h2 className="mt-4 text-2xl font-bold text-primary">Quotation request received</h2>
              <p className="mt-2 text-muted-foreground">A project specialist will reach out shortly. For urgent requests, please call our Nairobi office.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="rounded-2xl bg-card p-8 shadow-[var(--shadow-card)]"
            >
              <h2 className="text-2xl font-bold">Quotation details</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Full Name *" required />
                <Field label="Organization / Hospital *" required />
                <Field label="Designation" />
                <Field label="Country *" required />
                <Field label="Email *" type="email" required />
                <Field label="Phone *" required />
                <div className="sm:col-span-2">
                  <Label>Solution Area *</Label>
                  <select required className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm">
                    <option value="">Select a solution area</option>
                    {SOLUTIONS.map((s) => (
                      <option key={s.slug} value={s.slug}>{s.title}</option>
                    ))}
                    <option value="multi">Multi-department / Full Hospital</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <Label>Specific equipment or scope *</Label>
                  <textarea required rows={5} value={scope} onChange={(e) => setScope(e.target.value)} placeholder="e.g. 16-slice CT scanner + PACS, including installation, training and 2-year AMC." className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm" />
                </div>
                <Field label="Approximate budget range" />
                <Field label="Target installation date" type="date" />
                <div className="sm:col-span-2">
                  <Label>Additional notes</Label>
                  <textarea rows={3} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm" />
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">Joymedray does not publish pricing online. All quotations are tailored to project scope and current OEM availability.</p>
              <button type="submit" className="mt-6 rounded-md bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-light">
                Submit Quotation Request
              </button>
            </form>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-xs font-semibold uppercase tracking-wider text-primary">{children}</label>;
}
function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Label>{label}</Label>
      <input {...props} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm" />
    </div>
  );
}
