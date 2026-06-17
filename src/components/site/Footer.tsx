import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Linkedin, Facebook, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { SITE, whatsappLink } from "@/lib/site";

const COLS = [
  {
    title: "Company",
    links: [
      { label: "About Joymedray", to: "/about" },
      { label: "Our Solutions", to: "/solutions" },
      { label: "Projects", to: "/projects" },
      { label: "Manufacturers", to: "/manufacturers" },
      { label: "Careers", to: "/about" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Radiology Department", to: "/solutions" },
      { label: "Laboratory Setup", to: "/solutions" },
      { label: "Operating Theatre", to: "/solutions" },
      { label: "ICU & Critical Care", to: "/solutions" },
      { label: "Dialysis Centre", to: "/solutions" },
      { label: "Biomedical Engineering", to: "/biomedical-engineering" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Ministry of Health", to: "/industries" },
      { label: "County Governments", to: "/industries" },
      { label: "Private Hospitals", to: "/industries" },
      { label: "Faith-Based Hospitals", to: "/industries" },
      { label: "NGOs & Donor Programs", to: "/industries" },
      { label: "Research Institutions", to: "/industries" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#08172B] text-primary-foreground border-t border-white/5 relative z-10 shadow-[0_-15px_30px_-5px_rgba(0,0,0,0.3)]">
      <div className="container-px mx-auto max-w-[1400px] pt-24 pb-16 grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo inverse />
          <p className="mt-6 text-sm leading-relaxed text-white/70 max-w-md">
            Joymedray Ltd is a leading healthcare technology partner across East Africa — supplying,
            installing and supporting medical equipment, hospital infrastructure and biomedical
            engineering programs for governments, hospitals and donor-funded healthcare projects.
          </p>
          <div className="mt-6 space-y-2 text-sm text-white/80">
            <p className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-secondary-light" /> {SITE.address.street}, {SITE.address.city}, {SITE.address.country}</p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-secondary-light" /> {SITE.phonePrimary}</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-secondary-light" /> {SITE.email}</p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <a href={SITE.social.linkedin} aria-label="LinkedIn" className="h-9 w-9 grid place-items-center rounded-sm bg-white/10 hover:bg-secondary transition"><Linkedin className="h-4 w-4" /></a>
            <a href={SITE.social.facebook} aria-label="Facebook" className="h-9 w-9 grid place-items-center rounded-sm bg-white/10 hover:bg-secondary transition"><Facebook className="h-4 w-4" /></a>
            <a href={whatsappLink()} aria-label="WhatsApp" className="h-9 w-9 grid place-items-center rounded-sm bg-white/10 hover:bg-secondary transition"><MessageCircle className="h-4 w-4" /></a>
          </div>
        </div>

        {COLS.map((col) => (
          <div key={col.title}>
            <h4 className="text-white text-sm font-bold uppercase tracking-[0.12em] mb-5">{col.title}</h4>
            <ul className="space-y-3 text-sm text-white/75">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="hover:text-secondary-light transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-px mx-auto max-w-[1400px] py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Joymedray Ltd. All rights reserved.</p>
          <p>Inspiring the future of healthcare in Africa.</p>
        </div>
      </div>
    </footer>
  );
}
