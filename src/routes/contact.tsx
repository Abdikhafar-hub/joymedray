import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
import img from "@/assets/about-hospital.jpg";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Joymedray Ltd | Nairobi Headquarters" },
      { name: "description", content: "Speak to the Joymedray team in Nairobi, Kenya. Sales, projects, biomedical service, training and partnerships." },
      { property: "og:title", content: "Contact — Joymedray Ltd" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact"
        title="Talk to our healthcare technology team"
        intro="Reach our Nairobi headquarters for sales, projects, biomedical service, training, partnerships or media enquiries."
        image={img}
        crumbs={[{ label: "Contact" }]}
      />

      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <aside className="space-y-6 lg:col-span-1">
            {[
              { icon: MapPin, t: "Head Office", d: `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.country}` },
              { icon: Phone, t: "Phone", d: `${SITE.phonePrimary} · ${SITE.phoneSecondary}` },
              { icon: Mail, t: "Email", d: `${SITE.email} · ${SITE.emailSales}` },
              { icon: Clock, t: "Working Hours", d: SITE.hours },
            ].map((c) => (
              <div key={c.t} className="rounded-xl border border-border bg-card p-5">
                <c.icon className="h-6 w-6 text-secondary" />
                <h3 className="mt-3 text-sm font-semibold uppercase tracking-wider text-primary">{c.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
              </div>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[oklch(0.66_0.17_152)] px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </aside>

          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-card p-8 shadow-[var(--shadow-card)]">
              <h2 className="text-2xl font-bold">Send us a message</h2>
              <p className="mt-2 text-sm text-muted-foreground">Tell us about your project, equipment requirement or service need.</p>
              {sent ? (
                <div className="mt-6 rounded-lg border border-secondary bg-secondary/10 p-6 text-sm text-secondary">
                  Thank you. Our team will be in touch within one business day.
                </div>
              ) : (
                <form
                  onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                  className="mt-6 grid gap-4 sm:grid-cols-2"
                >
                  <Input label="Full Name *" name="name" required />
                  <Input label="Organization" name="org" />
                  <Input label="Email *" name="email" type="email" required />
                  <Input label="Phone *" name="phone" required />
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary">Subject</label>
                    <select className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm">
                      <option>Sales / Quotation</option>
                      <option>Project Enquiry</option>
                      <option>Biomedical Service / AMC</option>
                      <option>Partnership</option>
                      <option>Training</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary">Message *</label>
                    <textarea required rows={5} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm" />
                  </div>
                  <div className="sm:col-span-2 flex flex-wrap gap-3">
                    <button type="submit" className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-light">Send Message</button>
                    <Link to="/request-quotation" className="rounded-md border border-primary bg-background px-6 py-3 text-sm font-semibold text-primary hover:bg-surface">Request Detailed Quotation</Link>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-primary">{label}</label>
      <input {...props} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm" />
    </div>
  );
}
