import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SOLUTIONS_BY_SLUG, SOLUTIONS, type Solution } from "@/lib/solutions";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const sol = SOLUTIONS_BY_SLUG[params.slug];
    if (!sol) throw notFound();
    return { sol };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.sol;
    if (!s) return { meta: [{ title: "Solution — Joymedray Ltd" }] };
    return {
      meta: [
        { title: `${s.title} | Joymedray Ltd` },
        { name: "description", content: s.short },
        { property: "og:title", content: `${s.title} — Joymedray Ltd` },
        { property: "og:description", content: s.short },
        { property: "og:url", content: `/solutions/${s.slug}` },
        { property: "og:image", content: s.image },
      ],
      links: [{ rel: "canonical", href: `/solutions/${s.slug}` }],
    };
  },
  component: SolutionDetail,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">Solution not found</h1>
        <Link to="/solutions" className="mt-6 inline-block text-secondary">Back to solutions</Link>
      </div>
    </SiteLayout>
  ),
});

function SolutionDetail() {
  const { sol } = Route.useLoaderData() as { sol: Solution };
  const related = SOLUTIONS.filter((s) => s.slug !== sol.slug).slice(0, 3);

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Solution"
        title={sol.title}
        intro={sol.short}
        image={sol.image}
        crumbs={[{ label: "Solutions", to: "/solutions" }, { label: sol.title }]}
      />

      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl font-bold">Overview</h2>
              <p className="mt-3 text-muted-foreground">{sol.overview}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Capabilities</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {sol.capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Equipment categories</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {sol.equipment.map((e) => (
                  <span key={e} className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-primary">{e}</span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Outcomes we deliver</h2>
              <ul className="mt-4 space-y-2">
                {sol.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <ArrowRight className="mt-0.5 h-4 w-4 flex-shrink-0 text-secondary" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <h3 className="text-lg font-semibold text-primary">Plan this solution</h3>
              <p className="mt-2 text-sm text-muted-foreground">Speak to our project team for site assessment, BOQ and budgetary quotation.</p>
              <div className="mt-4 space-y-2">
                <Link to="/request-quotation" className="block w-full rounded-md bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:bg-primary-light">Request Quotation</Link>
                <a href={whatsappLink(`Hello Joymedray, I'd like to discuss ${sol.title}.`)} target="_blank" rel="noreferrer" className="block w-full rounded-md border border-secondary bg-background px-4 py-2.5 text-center text-sm font-semibold text-secondary hover:bg-surface">WhatsApp Project Team</a>
                <Link to="/contact" className="block w-full rounded-md border border-border bg-background px-4 py-2.5 text-center text-sm font-semibold text-primary hover:bg-surface">Contact Us</Link>
              </div>
            </div>

            <div className="rounded-2xl bg-surface p-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-primary">Related Solutions</h4>
              <ul className="mt-3 space-y-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link to="/solutions/$slug" params={{ slug: r.slug }} className="flex items-center justify-between text-sm hover:text-secondary">
                      {r.title} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
