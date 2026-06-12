// Shared site config used across header, footer, SEO, JSON-LD.
export const SITE = {
  name: "Joymedray Ltd",
  legalName: "Joymedray Limited",
  tagline: "Global Healthcare Technology Partner",
  description:
    "Joymedray Ltd delivers healthcare technology, hospital infrastructure, biomedical engineering and medical equipment solutions to governments, hospitals and healthcare investors across Kenya and Africa.",
  email: "info@joymedray.co.ke",
  emailSales: "sales@joymedray.co.ke",
  phonePrimary: "+254 700 000 000",
  phoneSecondary: "+254 720 000 000",
  whatsapp: "254700000000",
  whatsappDisplay: "+254 700 000 000",
  address: {
    street: "Westlands Business Park, Waiyaki Way",
    city: "Nairobi",
    country: "Kenya",
  },
  hours: "Mon – Fri · 08:00 – 17:30 EAT",
  social: {
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
    twitter: "https://twitter.com/",
  },
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Solutions", to: "/solutions" },
  { label: "Products", to: "/products" },
  { label: "Industries", to: "/industries" },
  { label: "Projects", to: "/projects" },
  { label: "Manufacturers", to: "/manufacturers" },
  { label: "Biomedical", to: "/biomedical-engineering" },
  { label: "Resources", to: "/resources" },
  { label: "Contact", to: "/contact" },
] as const;

export function whatsappLink(message = "Hello Joymedray, I'd like to enquire about your healthcare solutions.") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
