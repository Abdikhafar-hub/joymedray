import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SITE, whatsappLink } from "@/lib/site";
import { 
  MessageCircle, 
  FileText, 
  Phone, 
  Search, 
  X, 
  Check, 
  Info, 
  Tag, 
  FileQuestion,
  HelpCircle,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { useState, useEffect, FormEvent } from "react";
import { z } from "zod";
import { 
  CATEGORIES, 
  searchEquipmentItems, 
  getCategoryBySlug, 
  getEquipmentItemById, 
  getAllEquipmentItems 
} from "@/lib/equipment-data";
import type { EquipmentItem } from "@/lib/equipment-data/types";
import heroRad from "@/assets/hero-radiology.jpg";

// Query Parameter Validation Schema
const productSearchSchema = z.object({
  category: z.string().optional().catch(""),
  q: z.string().optional().catch(""),
  item: z.string().optional().catch(""),
});

export const Route = createFileRoute("/products")({
  validateSearch: (search) => productSearchSchema.parse(search),
  head: (ctx) => {
    const search = (ctx.search || {}) as { category?: string; q?: string };
    const catName = search.category ? search.category : "Catalog";
    const qStr = search.q ? ` matching "${search.q}"` : "";
    return {
      meta: [
        { title: `Medical Equipment ${catName}${qStr} | Joymedray Ltd` },
        { name: "description", content: `Browse clinical medical systems in ${catName}. Premium inquiry-only medical equipment supply. No public pricing.` },
        { property: "og:title", content: `Joymedray Medical Equipment - ${catName}` },
        { property: "og:url", content: "/products" },
      ],
      links: [{ rel: "canonical", href: "/products" }],
    };
  },
  component: ProductsPage,
});

function ProductsPage() {
  const { category, q, item: itemId } = Route.useSearch();
  const navigate = Route.useNavigate();

  const [inPageSearch, setInPageSearch] = useState(q || "");
  const [quickInquiryProduct, setQuickInquiryProduct] = useState<EquipmentItem | null>(null);
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: "", email: "", phone: "", message: "" });

  // Sync state with URL parameter changes
  useEffect(() => {
    setInPageSearch(q || "");
  }, [q]);

  const activeCategory = category ? getCategoryBySlug(category) : undefined;
  const filteredProducts = searchEquipmentItems(q || "", category || "");
  const selectedItem = itemId ? getEquipmentItemById(itemId) : undefined;

  // Handle in-page search submission
  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate({
      search: (prev) => ({
        ...prev,
        q: inPageSearch || undefined,
      }),
    });
  };

  // Change category filter
  const selectCategory = (slug: string) => {
    navigate({
      search: (prev) => ({
        ...prev,
        category: slug === "all" ? undefined : slug,
      }),
    });
  };

  // Reset all filters
  const resetFilters = () => {
    setInPageSearch("");
    navigate({
      search: () => ({}),
    });
  };

  // Open Quick Inquiry Modal
  const openQuickInquiry = (item: EquipmentItem) => {
    setQuickInquiryProduct(item);
    setInquiryForm({
      name: "",
      email: "",
      phone: "",
      message: `I would like to inquire about pricing and availability for the ${item.name} (${item.id}). Please send me details.`,
    });
    setInquirySent(false);
  };

  // Submit Quick Inquiry Form
  const handleInquirySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Simulate API Submission
    setTimeout(() => {
      setInquirySent(true);
    }, 400);
  };

  return (
    <SiteLayout>
      {/* Category Hero Area */}
      <PageHero
        eyebrow={activeCategory ? "Clinical Department" : "Equipment Portfolio"}
        title={activeCategory ? activeCategory.name : "Medical equipment & hospital technology"}
        intro={activeCategory ? activeCategory.description : "A representative selection from our professional medical equipment portfolio. Joymedray does not publish pricing — all enquiries are scoped to project specification, commissioning needs and current OEM availability."}
        image={activeCategory?.heroImage ? activeCategory.heroImage : heroRad}
        crumbs={activeCategory ? [{ label: "Products", to: "/products" }, { label: activeCategory.name }] : [{ label: "Products" }]}
      />

      {/* Categories Horizontal Tabs */}
      <section className="bg-background border-b border-border py-3 sm:py-6 sticky top-[60px] sm:top-[80px] z-30 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-2 sm:mb-4">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground">Departments / Categories</h2>
            {(category || q) && (
              <button 
                onClick={resetFilters} 
                className="text-xs font-semibold text-secondary hover:text-secondary-light flex items-center gap-1 transition"
              >
                Clear all filters <X className="h-3 w-3" />
              </button>
            )}
          </div>
          <div className="flex flex-nowrap overflow-x-auto pb-1 gap-2 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none]">
            <button
              onClick={() => selectCategory("all")}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold border transition-all ${
                !category
                  ? "bg-primary border-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-primary hover:border-secondary hover:text-secondary"
              }`}
            >
              All Categories
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.slug}
                onClick={() => selectCategory(c.slug)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold border transition-all ${
                  category?.toLowerCase() === c.slug.toLowerCase()
                    ? "bg-primary border-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-primary hover:border-secondary hover:text-secondary"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Search Bar & Stats Section */}
      <section className="bg-surface py-6 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-primary">{filteredProducts.length}</span> medical solutions 
              {activeCategory ? ` under ${activeCategory.name}` : ""}
              {q ? ` matching "${q}"` : ""}
            </p>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex max-w-md w-full gap-2">
            <div className="relative flex-1">
              <input
                type="search"
                value={inPageSearch}
                onChange={(e) => setInPageSearch(e.target.value)}
                placeholder="Search within listing..."
                className="w-full rounded-md border border-input bg-card pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
            <button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary-light px-4 py-2 rounded-md text-sm font-semibold transition"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Main Grid View */}
      <section className="bg-surface py-12 min-h-[500px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-card rounded-2xl border border-border max-w-2xl mx-auto p-8 shadow-card">
              <HelpCircle className="h-16 w-16 text-muted-foreground/60 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-primary">No medical equipment found</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                We couldn't find any products matching your current filters. You can clear your search query or department filters to see more results.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 inline-flex items-center justify-center rounded-md bg-secondary text-secondary-foreground px-5 py-2.5 text-sm font-semibold hover:bg-secondary-light transition shadow-sm"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
              {filteredProducts.map((item) => (
                <article 
                  key={item.id} 
                  className="flex flex-col overflow-hidden rounded-xl bg-card border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300 h-[310px] sm:h-auto"
                >
                  {/* Product Image */}
                  <div 
                    onClick={() => navigate({ search: (prev) => ({ ...prev, item: item.id }) })}
                    className="w-full aspect-square sm:aspect-[4/3] overflow-hidden bg-muted relative group cursor-pointer"
                  >
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      loading="lazy" 
                      className="h-full w-full object-contain sm:object-cover p-2 sm:p-0 group-hover:scale-105 transition duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 hidden sm:flex items-end p-4">
                      <span className="text-white text-xs font-semibold flex items-center gap-1">
                        View clinical details <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-3 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="inline-flex items-center gap-0.5 rounded bg-secondary/10 px-1.5 py-0.5 text-[0.6rem] sm:text-2xs font-semibold uppercase tracking-wider text-secondary">
                          <Tag className="h-2 w-2 sm:h-2.5 sm:w-2.5" /> {item.category}
                        </span>
                      </div>
                      <h3 
                        onClick={() => navigate({ search: (prev) => ({ ...prev, item: item.id }) })}
                        className="text-xs sm:text-base font-bold text-primary hover:text-secondary transition cursor-pointer line-clamp-2 leading-snug"
                      >
                        {item.name}
                      </h3>
                      <p className="mt-2 text-xs text-muted-foreground line-clamp-3 flex-1 hidden sm:block">
                        {item.shortDescription}
                      </p>

                      {/* Features Snippet */}
                      <div className="mt-4 border-t border-border/60 pt-4 hidden sm:block">
                        <span className="text-2xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">Key Specs</span>
                        <ul className="space-y-1">
                          {item.keyFeatures.slice(0, 3).map((feat, index) => (
                            <li key={index} className="text-2xs text-foreground/80 flex items-center gap-1.5">
                              <Check className="h-3.5 w-3.5 text-secondary shrink-0" />
                              <span className="truncate">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* CTAs */}
                    {/* Mobile: 2 buttons side-by-side */}
                    <div className="mt-auto pt-2.5 border-t border-border/40 flex sm:hidden gap-1.5">
                      <button
                        onClick={() => openQuickInquiry(item)}
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded bg-secondary px-2 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider text-secondary-foreground hover:bg-secondary-light transition shadow-sm"
                      >
                        Request Price
                      </button>
                      <a
                        href={whatsappLink(`Hello Joymedray, I am interested in inquiring about the "${item.name}" (ID: ${item.id}). Please share availability and technical brochures.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded border border-[#25D366] bg-card text-[#25D366] px-2 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider hover:bg-[#25D366]/5 transition"
                      >
                        <MessageCircle className="h-3 w-3 fill-current" /> WhatsApp
                      </a>
                    </div>

                    {/* Desktop/Tablet: 4 buttons grid */}
                    <div className="mt-6 hidden sm:grid grid-cols-2 gap-2 pt-2 border-t border-border/40">
                      <button
                        onClick={() => openQuickInquiry(item)}
                        className="inline-flex items-center justify-center gap-1 rounded-md bg-secondary px-3 py-2 text-2xs font-bold uppercase tracking-wider text-secondary-foreground hover:bg-secondary-light transition shadow-sm"
                      >
                        Inquire Price
                      </button>
                      <Link
                        to="/request-quotation"
                        search={{ product: item.name }}
                        className="inline-flex items-center justify-center gap-1 rounded-md bg-primary px-3 py-2 text-2xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary-light transition shadow-sm"
                      >
                        <FileText className="h-3 w-3" /> Request Quote
                      </Link>
                      <a
                        href={`tel:${SITE.phonePrimary.replace(/\s+/g, "")}`}
                        className="inline-flex items-center justify-center gap-1 rounded-md border border-border bg-card px-3 py-2 text-2xs font-bold uppercase tracking-wider text-foreground hover:bg-muted transition"
                      >
                        <Phone className="h-3 w-3" /> Call Now
                      </a>
                      <a
                        href={whatsappLink(`Hello Joymedray, I am interested in inquiring about the "${item.name}" (ID: ${item.id}). Please share availability and technical brochures.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1 rounded-md border border-[#25D366] bg-card text-[#25D366] px-3 py-2 text-2xs font-bold uppercase tracking-wider hover:bg-[#25D366]/5 transition"
                      >
                        <MessageCircle className="h-3 w-3 fill-current" /> WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Premium Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-card rounded-2xl border border-border shadow-elevated overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Close Button */}
            <button
              onClick={() => navigate({ search: (prev) => ({ ...prev, item: undefined }) })}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-card/80 border border-border hover:bg-muted text-primary transition shadow-sm"
              aria-label="Close details"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid md:grid-cols-12 gap-0">
              {/* Modal Left Column: Large Image */}
              <div className="md:col-span-5 relative bg-muted min-h-[280px] md:min-h-full">
                <img 
                  src={selectedItem.image} 
                  alt={selectedItem.name} 
                  className="absolute inset-0 h-full w-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent hidden md:block" />
              </div>

              {/* Modal Right Column: Detailed Product Specs */}
              <div className="md:col-span-7 p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
                <span className="inline-flex items-center gap-1 rounded bg-secondary/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-secondary mb-3">
                  <Tag className="h-3 w-3" /> {selectedItem.category}
                </span>
                
                <h2 className="text-xl sm:text-2xl font-extrabold text-primary leading-tight">
                  {selectedItem.name}
                </h2>
                
                <p className="mt-1 text-2xs text-muted-foreground font-mono">
                  Product Code: {selectedItem.id.toUpperCase()}
                </p>

                <div className="mt-4 border-t border-border/60 pt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Overview</h4>
                  <p className="mt-2 text-xs text-foreground/80 leading-relaxed whitespace-pre-line">
                    {selectedItem.detailedDescription}
                  </p>
                </div>

                {/* Key Features List */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Technical Specifications</h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selectedItem.keyFeatures.map((feat, index) => (
                      <div key={index} className="text-xs text-foreground/90 flex items-start gap-2">
                        <Check className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Common Use Cases */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3 font-semibold">Common Applications</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedItem.commonUseCases.map((use, index) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center gap-1 rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-primary border border-border"
                      >
                        <Sparkles className="h-3 w-3 text-secondary" /> {use}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 4 Required CTAs inside Modal */}
                <div className="mt-8 border-t border-border pt-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <button
                      onClick={() => openQuickInquiry(selectedItem)}
                      className="inline-flex items-center justify-center gap-1 rounded-md bg-secondary px-3 py-2.5 text-2xs font-bold uppercase tracking-wider text-secondary-foreground hover:bg-secondary-light transition shadow-sm"
                    >
                      Inquire Price
                    </button>
                    <Link
                      to="/request-quotation"
                      search={{ product: selectedItem.name }}
                      className="inline-flex items-center justify-center gap-1 rounded-md bg-primary px-3 py-2.5 text-2xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary-light transition shadow-sm"
                    >
                      <FileText className="h-3.5 w-3.5" /> Request Quote
                    </Link>
                    <a
                      href={`tel:${SITE.phonePrimary.replace(/\s+/g, "")}`}
                      className="inline-flex items-center justify-center gap-1 rounded-md border border-border bg-card px-3 py-2.5 text-2xs font-bold uppercase tracking-wider text-foreground hover:bg-muted transition"
                    >
                      <Phone className="h-3.5 w-3.5" /> Call Now
                    </a>
                    <a
                      href={whatsappLink(`Hello Joymedray, I am reviewing the detailed specifications for the "${selectedItem.name}" and would like to receive product catalogues and lead times.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-md border border-[#25D366] bg-card text-[#25D366] px-3 py-2.5 text-2xs font-bold uppercase tracking-wider hover:bg-[#25D366]/5 transition"
                    >
                      <MessageCircle className="h-3.5 w-3.5 fill-current" /> WhatsApp
                    </a>
                  </div>
                </div>

                {/* Help/Notice banner */}
                <div className="mt-6 rounded-lg bg-surface border border-border p-4 flex items-start gap-3">
                  <Info className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <div className="text-2xs text-muted-foreground leading-normal">
                    <span className="font-semibold text-primary block mb-0.5">Procurement Inquiry Note</span>
                    All hardware acquisitions are subject to custom project sizing, shipping logistics, local regulatory licensing, and OEM certification. Live online pricing is not available to protect OEM distribution rights.
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Inquiry Modal overlay */}
      {quickInquiryProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-card rounded-2xl border border-border shadow-elevated p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-150">
            
            <button
              onClick={() => setQuickInquiryProduct(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-muted text-primary transition"
              aria-label="Close inquiry form"
            >
              <X className="h-4 w-4" />
            </button>

            {inquirySent ? (
              <div className="text-center py-6">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-secondary/15 text-secondary mb-4">
                  <Check className="h-6 w-6 stroke-[3]" />
                </div>
                <h3 className="text-lg font-bold text-primary">Inquiry Submitted</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  Thank you! Your pricing inquiry for <strong>{quickInquiryProduct.name}</strong> has been received. Our sales division will email or call you shortly.
                </p>
                <button
                  onClick={() => setQuickInquiryProduct(null)}
                  className="mt-6 w-full rounded-md bg-primary text-primary-foreground py-2 text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition"
                >
                  Return to Catalog
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-bold text-primary">Quick Price Inquiry</h3>
                <p className="mt-1 text-2xs text-muted-foreground">
                  Inquire for: <span className="font-semibold text-foreground">{quickInquiryProduct.name}</span>
                </p>

                <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      placeholder="e.g. Dr. John Doe"
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-2xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={inquiryForm.email}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                        placeholder="john@hospital.org"
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-secondary/40"
                      />
                    </div>
                    <div>
                      <label className="block text-2xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={inquiryForm.phone}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                        placeholder="+254 700 000 000"
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-secondary/40"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Inquiry Scope / Message *</label>
                    <textarea
                      required
                      rows={3}
                      value={inquiryForm.message}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-secondary/40 resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full rounded-md bg-secondary text-secondary-foreground py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-secondary-light transition shadow-sm"
                    >
                      Submit Price Inquiry
                    </button>
                    <p className="mt-2 text-3xs text-center text-muted-foreground">
                      * Joymedray will verify your institutional credentials before sharing official quotation documents.
                    </p>
                  </div>
                </form>
              </div>
            )}

          </div>
        </div>
      )}

    </SiteLayout>
  );
}
