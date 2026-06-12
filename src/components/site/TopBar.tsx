import { Mail, Phone, MapPin, Clock, Linkedin, Facebook, MessageCircle } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";

export function TopBar() {
  return (
    <div className="hidden lg:block bg-primary text-primary-foreground text-xs">
      <div className="container-px mx-auto max-w-[1400px] flex items-center justify-between py-2.5">
        <div className="flex items-center gap-6 text-white/80">
          <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary-light" />
            {SITE.tagline}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5" /> {SITE.phonePrimary}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5" /> {SITE.email}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> {SITE.address.city}, {SITE.address.country}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {SITE.hours}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a href={SITE.social.linkedin} aria-label="LinkedIn" className="hover:text-secondary-light transition">
            <Linkedin className="h-3.5 w-3.5" />
          </a>
          <a href={SITE.social.facebook} aria-label="Facebook" className="hover:text-secondary-light transition">
            <Facebook className="h-3.5 w-3.5" />
          </a>
          <a href={whatsappLink()} aria-label="WhatsApp" className="hover:text-secondary-light transition">
            <MessageCircle className="h-3.5 w-3.5" />
          </a>
          <a
            href="/request-quotation"
            className="ml-2 inline-flex items-center rounded-sm bg-secondary px-3 py-1 font-semibold uppercase tracking-wider text-secondary-foreground hover:bg-secondary-light transition"
          >
            Request Quotation
          </a>
        </div>
      </div>
    </div>
  );
}
