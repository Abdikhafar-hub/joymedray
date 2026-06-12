import { MessageCircle, FileText } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function StickyMobileCTAs() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 bg-primary text-primary-foreground border-t border-white/10 shadow-elevated">
      <a
        href="/request-quotation"
        className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold uppercase tracking-wider"
      >
        <FileText className="h-4 w-4" /> Request Quote
      </a>
      <a
        href={whatsappLink()}
        className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold uppercase tracking-wider bg-secondary text-secondary-foreground"
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      aria-label="Chat on WhatsApp"
      className="hidden lg:flex fixed bottom-6 right-6 z-30 h-14 w-14 items-center justify-center rounded-full bg-[oklch(0.66_0.17_152)] text-white shadow-elevated hover:scale-105 transition"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
