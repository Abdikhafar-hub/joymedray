import { Link, useSearch, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV } from "@/lib/site";

const CATEGORIES = [
  { name: "All categories", slug: "all" },
  { name: "Diagnostic Imaging", slug: "diagnostic-imaging" },
  { name: "Cardiology", slug: "cardiology" },
  { name: "Operating Theatre", slug: "operating-theatre" },
  { name: "Laboratory", slug: "laboratory" },
  { name: "ICU & Critical Care", slug: "icu-critical-care" },
  { name: "Dialysis", slug: "dialysis" },
  { name: "Neonatal & Maternity", slug: "neonatal-maternity" },
  { name: "Dental", slug: "dental" },
  { name: "Ophthalmology", slug: "ophthalmology" },
  { name: "Rehabilitation", slug: "rehabilitation" },
  { name: "Hospital Furniture", slug: "hospital-furniture" },
  { name: "Medical Consumables", slug: "medical-consumables" },
  { name: "CSSD", slug: "cssd" },
  { name: "Medical Gas", slug: "medical-gas" },
  { name: "Healthcare IT", slug: "healthcare-it" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const searchParams = useSearch({ strict: false }) as any;
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Keep state synchronized with URL search params (e.g. from products page filters or direct links)
  useEffect(() => {
    if (searchParams) {
      if (searchParams.category) {
        // Find match in our categories list
        const matched = CATEGORIES.find(
          (c) => c.slug.toLowerCase() === searchParams.category.toLowerCase()
        );
        setSelectedCategory(matched?.slug || "all");
      } else {
        setSelectedCategory("all");
      }
      setSearchQuery(searchParams.q || "");
    }
  }, [searchParams?.category, searchParams?.q]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    navigate({
      to: "/products",
      search: {
        category: slug === "all" ? undefined : slug,
        q: searchQuery || undefined,
      },
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate({
      to: "/products",
      search: {
        category: selectedCategory === "all" ? undefined : selectedCategory,
        q: searchQuery || undefined,
      },
    });
  };

  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border shadow-card">
      {/* Logo + Search row */}
      <div className="container-px mx-auto max-w-[1400px] flex items-center justify-between md:grid md:grid-cols-[auto_1fr_auto] gap-4 py-2.5 sm:py-3">
        <Logo inHeader={true} />

        <form
          onSubmit={handleSubmit}
          className="hidden md:flex items-stretch h-12 rounded-md border border-border bg-background shadow-card overflow-hidden focus-within:ring-2 focus-within:ring-secondary/40"
        >
          <div className="relative">
            <select
              name="category"
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="h-full pl-4 pr-9 text-sm font-medium text-foreground bg-muted/40 border-r border-border appearance-none cursor-pointer focus:outline-none"
              aria-label="Search category"
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
          <input
            type="search"
            name="q"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search medical equipment, manufacturers, solutions…"
            className="flex-1 px-4 text-sm placeholder:text-muted-foreground bg-transparent focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="px-5 bg-secondary text-secondary-foreground hover:bg-secondary-light transition"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>

        <button
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-border"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div className="hidden lg:block" />
      </div>

      {/* Nav row */}
      <nav className="hidden lg:block border-t border-border bg-surface">
        <div className="container-px mx-auto max-w-[1400px] flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{
                className:
                  "text-secondary border-secondary",
              }}
              inactiveProps={{ className: "text-foreground border-transparent hover:text-primary" }}
              className="relative px-4 py-3.5 text-[0.82rem] font-semibold uppercase tracking-[0.08em] border-b-2 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile nav */}
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container-px mx-auto max-w-[1400px] flex flex-col py-2">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-semibold text-foreground border-b border-border/60 last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/request-quotation"
              onClick={() => setOpen(false)}
              className="mt-3 mb-2 inline-flex items-center justify-center rounded-md bg-secondary text-secondary-foreground py-3 text-sm font-bold uppercase tracking-wider"
            >
              Request Quotation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
