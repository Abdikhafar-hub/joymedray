import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SOLUTIONS } from "@/lib/solutions";
import { ArrowRight } from "lucide-react";
import heroRad from "@/assets/hero-radiology.jpg";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Healthcare Solutions | Joymedray Ltd" },
      { name: "description", content: "Explore Joymedray's complete healthcare solutions: imaging, OR, ICU, laboratory, dialysis, maternity, cardiology, dental, ophthalmology, rehabilitation, hospital furniture and medical gas." },
      { property: "og:title", content: "Healthcare Solutions — Joymedray Ltd" },
      { property: "og:description", content: "12 turnkey solutions covering every clinical department in modern hospitals." },
      { property: "og:url", content: "/solutions" },
    ],
    links: [{ rel: "canonical", href: "/solutions" }],
  }),
  component: SolutionsIndex,
});

function SolutionsIndex() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Solutions"
        title="Turnkey healthcare solutions for every department"
        intro="From single equipment supply to full hospital fit-outs, our solutions span the entire clinical journey — diagnostics, surgery, critical care, renal, maternal, ambulatory and ancillary services."
        image={heroRad}
        crumbs={[{ label: "Solutions" }]}
      />
      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((s) => (
              <Link
                key={s.slug}
                to="/solutions/$slug"
                params={{ slug: s.slug }}
                className="group overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)] transition hover:shadow-[var(--shadow-elevated)]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-full w-full object-cover transition group-hover:scale-105"
                    loading="lazy"
                    width={1280}
                    height={800}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-primary">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
                    Explore solution <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
