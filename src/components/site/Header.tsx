import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV } from "@/lib/site";

const CATEGORIES = [
  "All categories",
  "Diagnostic Imaging",
  "Cardiology",
  "Operating Theatre",
  "Laboratory",
  "ICU & Critical Care",
  "Dialysis",
  "Neonatal & Maternity",
  "Dental",
  "Ophthalmology",
  "Rehabilitation",
  "Hospital Furniture",
  "Medical Consumables",
  "CSSD",
  "Medical Gas",
  "Healthcare IT",
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border shadow-card">
      {/* Logo + Search row */}
      <div className="container-px mx-auto max-w-[1400px] grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_1fr_auto] items-center gap-4 py-4">
        <Logo />

        <form
          action="/products"
          className="hidden md:flex items-stretch h-12 rounded-md border border-border bg-background shadow-card overflow-hidden focus-within:ring-2 focus-within:ring-secondary/40"
        >
          <div className="relative">
            <select
              name="category"
              className="h-full pl-4 pr-9 text-sm font-medium text-foreground bg-muted/40 border-r border-border appearance-none cursor-pointer focus:outline-none"
              aria-label="Search category"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
          <input
            type="search"
            name="q"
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
