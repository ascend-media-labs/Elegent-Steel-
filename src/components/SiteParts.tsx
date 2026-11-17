import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Cog, Construction, Factory, Layers3, MapPin, PackageCheck, Warehouse, Wrench, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { applicationAreas, company, galleryImages, imageSet, products } from "@/data/products";

const areaIcons: Record<string, LucideIcon> = { Building2, Cog, Construction, Factory, Wrench, Warehouse, Layers3, PackageCheck };

export function SectionEyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`flex items-center gap-2 text-[11px] font-bold uppercase text-brand-red ${light ? "" : ""}`}><span className={`h-px w-7 ${light ? "bg-brand-red" : "bg-brand-red"}`} aria-hidden="true" />{children}</p>;
}

export function SectionHeading({ label, title, description, light = false, align = "left" }: { label: string; title: string; description?: string; light?: boolean; align?: "left" | "center" }) {
  return <div className={`mb-8 sm:mb-11 ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}><SectionEyebrow light={light}>{label}</SectionEyebrow><h2 className={`mt-4 font-display text-3xl font-bold leading-[1.12] sm:text-4xl lg:text-[46px] ${light ? "text-background" : "text-foreground"}`}>{title}</h2>{description && <p className={`mt-4 max-w-2xl text-sm leading-7 sm:text-base ${align === "center" ? "mx-auto" : ""} ${light ? "text-background/70" : "text-muted-foreground"}`}>{description}</p>}</div>;
}

export function Breadcrumbs({ items }: { items: { label: string; to?: "/" | "/about" | "/products" | "/infrastructure" | "/quality" | "/contact" }[] }) {
  return <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-background/70"><Link to="/" className="transition hover:text-background">Home</Link>{items.map((item, index) => <span key={`${item.label}-${index}`} className="flex items-center gap-2"><span aria-hidden="true">/</span>{item.to ? <Link to={item.to} className="transition hover:text-background">{item.label}</Link> : <span aria-current="page" className="text-background">{item.label}</span>}</span>)}</nav>;
}

export function PageHero({ label, title, description, image, breadcrumb, compact = false, children }: { label: string; title: string; description: string; image: string; breadcrumb: { label: string; to?: "/" | "/about" | "/products" | "/infrastructure" | "/quality" | "/contact" }[]; compact?: boolean; children?: React.ReactNode }) {
  return <section className={`relative isolate flex ${compact ? "min-h-[310px]" : "min-h-[390px] sm:min-h-[455px]"} items-end overflow-hidden bg-foreground`}><img src={image} alt="" aria-hidden="true" fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover" /><div className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/25" /><div className={`mx-auto w-full max-w-7xl px-5 ${compact ? "pb-10 pt-10 sm:pb-12" : "pb-12 pt-16 sm:pb-16"} sm:px-9 lg:px-12`}><Breadcrumbs items={breadcrumb} /><SectionEyebrow light>{label}</SectionEyebrow><h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.04] text-background sm:text-5xl lg:text-6xl">{title}</h1><p className="mt-5 max-w-2xl text-sm leading-7 text-background/85 sm:text-base">{description}</p>{children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}</div><div className="absolute bottom-0 left-0 h-1 w-28 bg-brand-red" /></section>;
}

export function ProductCard({ slug }: { slug: string }) {
  const product = products.find((item) => item.slug === slug);
  if (!product) return null;
  return <article className="group min-w-0 overflow-hidden border border-border bg-background transition duration-300 hover:-translate-y-1 hover:shadow-lg"><Link to="/products/$productSlug" params={{ productSlug: product.slug }} aria-label={`View ${product.heading}`} className="relative block aspect-[1.3/1] overflow-hidden bg-industrial"><img src={product.image} alt={product.alt} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-[1.035]" /><span className="absolute bottom-3 left-3 bg-foreground px-3 py-1.5 text-[9px] font-bold uppercase text-background">{product.category}</span></Link><div className="p-5 sm:p-6"><h3 className="font-display text-2xl font-bold">{product.heading}</h3><p className="mt-2.5 min-h-14 text-sm leading-6 text-muted-foreground">{product.description}</p><div className="mt-4 border-t border-border pt-4"><p className="text-[10px] font-bold uppercase text-muted-foreground">Available dimensions</p><div className="mt-2 flex flex-wrap gap-1.5">{product.sizes.map((size) => <span key={size} className="border border-border bg-industrial px-2.5 py-1.5 text-[11px] font-semibold tabular-nums">{size}</span>)}</div></div><Button asChild variant="link" className="mt-4 h-auto justify-start p-0 text-sm font-semibold text-primary"><Link to="/products/$productSlug" params={{ productSlug: product.slug }}>Explore {product.title} <ArrowRight /></Link></Button></div></article>;
}

export function ProductGrid() { return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.slug} slug={product.slug} />)}</div>; }

export function SizeGrid({ sizes }: { sizes: string[] }) {
  return <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">{sizes.map((size, index) => <div key={size} className="relative flex min-h-24 items-center gap-4 border border-border bg-background p-4 sm:min-h-28 sm:p-5"><span className="grid size-9 shrink-0 place-items-center bg-accent text-xs font-bold text-primary">{String(index + 1).padStart(2, "0")}</span><span className="min-w-0 text-sm font-bold tabular-nums">{size}</span></div>)}</div>;
}

function ImageViewer({ image, onClose }: { image: (typeof galleryImages)[number] | null; onClose: () => void }) {
  return <Dialog open={Boolean(image)} onOpenChange={(open) => { if (!open) onClose(); }}><DialogContent className="max-w-5xl overflow-hidden border-0 bg-foreground p-1 sm:p-2"><DialogTitle className="sr-only">{image?.label ?? "Company steel photography"}</DialogTitle>{image && <figure><div className="relative grid max-h-[72vh] min-h-64 place-items-center overflow-hidden bg-foreground"><img src={image.src} alt={image.alt} className="max-h-[72vh] w-full object-contain" /><button type="button" aria-label="Close enlarged photograph" onClick={onClose} className="absolute right-3 top-3 grid size-10 place-items-center bg-background/90 text-foreground transition hover:bg-background"><X className="size-5" /></button></div><figcaption className="px-4 py-3 text-sm text-background">{image.label}</figcaption></figure>}</DialogContent></Dialog>;
}

export function ImageGallery({ masonry = false }: { masonry?: boolean }) {
  const [selected, setSelected] = useState<(typeof galleryImages)[number] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const images = galleryImages;
  useEffect(() => {
    if (masonry) return undefined;
    const timer = window.setInterval(() => setActiveIndex((current) => (current + 1) % images.length), 6000);
    return () => window.clearInterval(timer);
  }, [images.length, masonry]);
  const active = images[activeIndex] ?? images[0];

  if (!masonry && active) return <><div className="grid gap-0 overflow-hidden border border-border bg-foreground md:grid-cols-[minmax(0,1.25fr)_minmax(250px,.75fr)]"><button type="button" aria-label={`Enlarge ${active.label}`} onClick={() => setSelected(active)} className="group relative block min-h-[290px] overflow-hidden text-left sm:min-h-[420px]"><img key={active.src} src={active.src} alt={active.alt} className="hero-image-enter size-full min-h-[290px] object-cover transition duration-500 group-hover:scale-[1.025] sm:min-h-[420px]"/><span className="absolute bottom-4 left-4 bg-background/95 px-3 py-2 text-xs font-bold text-foreground">{active.label}</span></button><div className="flex flex-col justify-between gap-6 p-5 text-background sm:p-8"><div><SectionEyebrow light>REAL STEEL. REAL PHOTOGRAPHY.</SectionEyebrow><h3 className="mt-4 font-display text-2xl font-bold">A closer look at our product range.</h3><p className="mt-3 text-sm leading-6 text-background/70">View actual steel products from the Elegant Metals & Minerals stockyard.</p></div><div className="grid grid-cols-4 gap-2">{images.map((image, index) => <button key={image.src} type="button" aria-label={`Show ${image.label}`} aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)} className={`relative aspect-square overflow-hidden border transition ${index === activeIndex ? "border-brand-red ring-1 ring-brand-red" : "border-background/25 opacity-70 hover:opacity-100"}`}><img src={image.src} alt="" loading="lazy" className="size-full object-cover"/></button>)}</div><div className="flex items-center justify-between"><span className="text-xs text-background/65">{String(activeIndex + 1).padStart(2, "0")} <span className="mx-1 text-background/35">/</span> {String(images.length).padStart(2, "0")}</span><Button variant="hero" size="sm" className="rounded-sm text-xs" onClick={() => setSelected(active)}>View enlarged <ArrowUpRight /></Button></div></div></div><ImageViewer image={selected} onClose={() => setSelected(null)} /></>;

  return <><div className="grid auto-rows-[180px] gap-3 sm:auto-rows-[240px] sm:grid-cols-2">{images.map((image, index) => <button key={image.src} type="button" aria-label={`Enlarge ${image.label}`} onClick={() => setSelected(image)} className={`group relative overflow-hidden bg-industrial text-left ${index === 0 ? "sm:row-span-2 sm:h-full" : ""}`}><img src={image.src} alt={image.alt} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-[1.04]"/><span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-foreground/85 to-transparent px-4 pb-4 pt-10 text-xs font-semibold text-background"><span>{image.label}</span><ArrowUpRight className="size-4"/></span></button>)}</div><ImageViewer image={selected} onClose={() => setSelected(null)} /></>;
}

export function ApplicationsGrid({ dark = false }: { dark?: boolean }) {
  return <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">{applicationAreas.map((area, index) => { const Icon = areaIcons[area.icon] ?? Building2; return <div key={area.title} className={`flex min-h-20 items-center gap-4 border-b py-4 ${dark ? "border-background/20" : "border-border"}`}><span className={`grid size-10 shrink-0 place-items-center ${dark ? "bg-background/10 text-background" : "bg-accent text-primary"}`}><Icon className="size-5" aria-hidden="true" /></span><span className={`min-w-0 text-sm font-semibold ${dark ? "text-background" : "text-foreground"}`}>{area.title}</span><span className={`ml-auto text-xs tabular-nums ${dark ? "text-background/45" : "text-muted-foreground/70"}`}>{String(index + 1).padStart(2, "0")}</span></div>; })}</div>;
}

export function BusinessApproach({ variant = "light" }: { variant?: "light" | "dark" }) {
  const dark = variant === "dark";
  const principles = ["Product variety", "Quality focus", "Industrial supply", "Customer commitment"];
  const details = ["Multiple steel product categories and dimensional options.", "Attention to the product requirements discussed with each customer.", "Product availability intended to serve industrial requirements.", "Professional communication and dependable business relationships."];
  return <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">{principles.map((item, i) => <article key={item} className={`border-l-2 p-5 sm:p-6 ${dark ? "border-brand-red" : "border-brand-purple"} ${i > 0 ? dark ? "border-t border-t-background/15 sm:border-t-0" : "border-t border-t-border sm:border-t-0" : ""}`}><p className={`font-display text-4xl font-semibold ${dark ? "text-background/30" : "text-muted-foreground/35"}`}>{String(i + 1).padStart(2, "0")}</p><h3 className={`mt-4 font-display text-lg font-bold ${dark ? "text-background" : "text-foreground"}`}>{item}</h3><p className={`mt-2 text-sm leading-6 ${dark ? "text-background/65" : "text-muted-foreground"}`}>{details[i]}</p></article>)}</div>;
}

export function CtaSection({ title = "Looking for reliable steel product supply?", description = "Connect with our team to discuss your product requirements and available dimensions." }: { title?: string; description?: string }) {
  return <section className="relative isolate overflow-hidden bg-primary"><div className="absolute inset-y-0 right-0 -z-10 w-1/3 border-l border-background/10"/><div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-12 sm:px-9 md:flex-row md:items-end md:justify-between md:py-16 lg:px-12"><div className="max-w-2xl"><SectionEyebrow light>LET'S DISCUSS YOUR REQUIREMENTS</SectionEyebrow><h2 className="mt-3 font-display text-3xl font-bold leading-tight text-background sm:text-4xl">{title}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-background/75 sm:text-base">{description}</p></div><div className="flex shrink-0 flex-wrap gap-3"><Button asChild variant="corporate" className="h-11 rounded-sm px-5 text-xs uppercase"><Link to="/contact">Contact us <ArrowUpRight /></Link></Button><Button asChild variant="hero" className="h-11 rounded-sm px-5 text-xs uppercase"><a href={company.phoneHref}>Call now <ArrowUpRight /></a></Button></div></div><span className="absolute bottom-0 left-0 h-1 w-28 bg-brand-red" /></section>;
}

export function HomeHero() {
  const slides = [imageSet.billets, imageSet.roundBars, imageSet.blooms];
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [slides.length]);
  const previous = () => setIndex((current) => (current - 1 + slides.length) % slides.length);
  const next = () => setIndex((current) => (current + 1) % slides.length);
  const active = slides[index] ?? slides[0];
  if (!active) return null;
  return <section className="group/hero relative isolate flex min-h-[550px] items-end overflow-hidden bg-foreground sm:min-h-[660px] lg:min-h-[calc(100svh-76px)] lg:max-h-[790px]">
    {slides.map((slide, slideIndex) => <img key={slide.src} src={slide.src} alt={slideIndex === index ? slide.alt : ""} aria-hidden={slideIndex !== index} fetchPriority={slideIndex === 0 ? "high" : "auto"} className={`absolute inset-0 -z-20 size-full object-cover object-center transition-opacity duration-1000 ${slideIndex === index ? "opacity-100" : "opacity-0"}`} />)}
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/15" />
    <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-foreground/80 to-transparent" />
    <div className="mx-auto w-full max-w-7xl px-5 pb-10 pt-20 sm:px-9 sm:pb-14 lg:px-12 lg:pb-16">
      <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(160px,220px)]">
        <div className="max-w-3xl">
          <SectionEyebrow light>ENGINEERING STRENGTH. INDUSTRIAL EXCELLENCE.</SectionEyebrow>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.03] text-background sm:text-6xl lg:text-[76px]">Strength that<br/> shapes industries<span className="text-brand-red">.</span></h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-background/85 sm:text-base">Delivering quality-focused steel products with care, reliability, and a commitment to industrial excellence.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Button asChild variant="corporate" className="h-12 rounded-sm px-5 text-xs uppercase"><Link to="/products">Explore our products <ArrowRight/></Link></Button><Button asChild variant="hero" className="h-12 rounded-sm px-5 text-xs uppercase"><Link to="/contact">Contact our team <ArrowUpRight/></Link></Button></div>
        </div>
        <div className="hidden border-l border-background/40 pl-6 pb-2 text-right lg:block"><span className="text-xs text-background/65">STEEL PRODUCT RANGE</span><p className="mt-2 font-display text-2xl font-bold text-background">{active.label}</p><div className="mt-5 flex justify-end gap-1.5" aria-label={`Slide ${index + 1} of ${slides.length}`}>{slides.map((slide, slideIndex) => <button key={slide.src} type="button" onClick={() => setIndex(slideIndex)} aria-label={`Show slide ${slideIndex + 1}`} aria-current={slideIndex === index ? "true" : undefined} className={`h-1.5 transition-all ${index === slideIndex ? "w-8 bg-brand-red" : "w-4 bg-background/55 hover:bg-background"}`} />)}</div></div>
      </div>
      <div className="mt-11 flex items-end justify-between border-t border-background/35 pt-4 sm:mt-14 sm:pt-5"><div className="grid flex-1 gap-x-8 gap-y-3 sm:grid-cols-3 sm:gap-4">{["Quality-focused products", "Industrial steel solutions", "Reliable business support"].map((label, i) => <div key={label} className="flex min-w-0 items-center gap-2.5"><span className="grid size-6 shrink-0 place-items-center border border-background/45 text-[10px] font-semibold text-background">0{i + 1}</span><span className="min-w-0 text-xs font-medium text-background/85 sm:text-sm">{label}</span></div>)}</div><div className="ml-4 hidden gap-2 sm:flex"><Button variant="hero" size="icon" aria-label="Previous steel image" onClick={previous} className="size-10 rounded-sm"><ArrowLeft/></Button><Button variant="hero" size="icon" aria-label="Next steel image" onClick={next} className="size-10 rounded-sm"><ArrowRight/></Button></div></div>
      <div className="mt-4 flex justify-end gap-1.5 sm:hidden" aria-label={`Slide ${index + 1} of ${slides.length}`}>{slides.map((slide, slideIndex) => <button key={slide.src} type="button" onClick={() => setIndex(slideIndex)} aria-label={`Show slide ${slideIndex + 1}`} aria-current={slideIndex === index ? "true" : undefined} className={`h-1.5 transition-all ${index === slideIndex ? "w-8 bg-brand-red" : "w-4 bg-background/55"}`} />)}</div>
    </div>
  </section>;
}

export function CompanyContactStrip() {
  return <div className="grid border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-border">{[{ label: "Visit", value: company.shortAddress, icon: MapPin, href: company.directions }, { label: "Email", value: company.email, icon: ArrowUpRight, href: `mailto:${company.email}` }, { label: "Call", value: company.phone, icon: ArrowUpRight, href: company.phoneHref }].map((item) => <a key={item.label} href={item.href} target={item.label === "Visit" ? "_blank" : undefined} rel={item.label === "Visit" ? "noreferrer" : undefined} className="group flex min-w-0 items-start gap-3 border-b border-border p-4 transition last:border-b-0 hover:bg-industrial sm:border-0 sm:p-5"><item.icon className="mt-0.5 size-4 shrink-0 text-brand-red"/><span className="min-w-0"><span className="block text-[10px] font-bold uppercase text-muted-foreground">{item.label}</span><span className="mt-1 block text-xs font-medium leading-5 text-foreground group-hover:text-primary">{item.value}</span></span></a>)}</div>;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");

  function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = `Steel product enquiry from ${name.trim()}`;
    const body = [
      `Full name: ${name.trim()}`, `Company name: ${companyName.trim()}`, `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`, `Product interested in: ${product}`, `Required product size: ${size.trim()}`,
      `Quantity requirement: ${quantity.trim()}`, "", "Message:", message.trim(),
    ].join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return <form onSubmit={submitEnquiry} className="grid gap-5 sm:grid-cols-2">
    <div className="grid gap-1.5"><label htmlFor="enquiry-name" className="text-xs font-semibold">Full name <span className="text-destructive">*</span></label><input id="enquiry-name" name="name" autoComplete="name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className="h-11 w-full min-w-0 border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring" placeholder="Your name" /></div>
    <div className="grid gap-1.5"><label htmlFor="enquiry-company" className="text-xs font-semibold">Company name <span className="text-destructive">*</span></label><input id="enquiry-company" name="companyName" autoComplete="organization" required maxLength={120} value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="h-11 w-full min-w-0 border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring" placeholder="Your company" /></div>
    <div className="grid gap-1.5"><label htmlFor="enquiry-email" className="text-xs font-semibold">Email address <span className="text-destructive">*</span></label><input id="enquiry-email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 w-full min-w-0 border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring" placeholder="you@company.com" /></div>
    <div className="grid gap-1.5"><label htmlFor="enquiry-phone" className="text-xs font-semibold">Phone number</label><input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)} className="h-11 w-full min-w-0 border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring" placeholder="+91" /></div>
    <div className="grid gap-1.5"><label htmlFor="enquiry-product" className="text-xs font-semibold">Product interested in <span className="text-destructive">*</span></label><select id="enquiry-product" name="product" required value={product} onChange={(e) => setProduct(e.target.value)} className="h-11 w-full min-w-0 border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="" disabled>Select a product</option><option>Billets</option><option>Blooms</option><option>Round Bars</option><option>Other</option></select></div>
    <div className="grid gap-1.5"><label htmlFor="enquiry-size" className="text-xs font-semibold">Required product size <span className="text-destructive">*</span></label><input id="enquiry-size" name="size" required maxLength={100} value={size} onChange={(e) => setSize(e.target.value)} className="h-11 w-full min-w-0 border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring" placeholder="Enter required size" /></div>
    <div className="grid gap-1.5 sm:col-span-2"><label htmlFor="enquiry-quantity" className="text-xs font-semibold">Quantity requirement <span className="text-destructive">*</span></label><input id="enquiry-quantity" name="quantity" required maxLength={100} value={quantity} onChange={(e) => setQuantity(e.target.value)} className="h-11 w-full min-w-0 border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring" placeholder="Include the quantity and measurement unit" /></div>
    <div className="grid gap-1.5 sm:col-span-2"><label htmlFor="enquiry-message" className="text-xs font-semibold">Message <span className="text-destructive">*</span></label><textarea id="enquiry-message" name="message" rows={5} required maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full min-w-0 resize-y border border-input bg-background px-3 py-2.5 text-sm outline-none transition placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring" placeholder="Tell us about your steel product requirements"/></div>
    <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center"><Button type="submit" variant="corporate" className="h-11 w-full rounded-sm px-6 text-xs uppercase sm:w-auto">Prepare email enquiry <ArrowUpRight/></Button><span className="text-xs text-muted-foreground">Your enquiry will be composed in your email application.</span></div>
  </form>;
}