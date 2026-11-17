import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import logoAsset from "@/assets/elegant-metals-logo.png.asset.json";
import { company, products } from "@/data/products";
import { Button } from "@/components/ui/button";

const pageLinks = [
  { label: "Home", to: "/" as const },
  { label: "About us", to: "/about" as const },
  { label: "Infrastructure", to: "/infrastructure" as const },
  { label: "Quality", to: "/quality" as const },
  { label: "Contact", to: "/contact" as const },
];

function ProductLinks({ onSelect }: { onSelect?: () => void }) {
  return <div className="grid gap-1 border-t border-border pt-2">{products.map((product) => <Link key={product.slug} to="/products/$productSlug" params={{ productSlug: product.slug }} onClick={onSelect} className="flex items-center justify-between rounded-sm px-3 py-2.5 text-sm text-muted-foreground transition hover:bg-industrial hover:text-primary"><span>{product.title}</span><ArrowUpRight className="size-4" aria-hidden="true" /></Link>)}</div>;
}

export function SiteHeader() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto grid min-h-[76px] max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-8 lg:flex lg:justify-between lg:gap-7 lg:px-12">
        <Link to="/" aria-label="Elegant Metals & Minerals — home" onClick={() => setMenuOpen(false)} className="flex min-w-0 items-center"><img className="h-14 w-auto max-w-full shrink-0 object-contain sm:h-[62px]" src={logoAsset.url} alt="Elegant Metals & Minerals Pvt Ltd" /></Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:flex">
          {pageLinks.map((item) => <Link key={item.to} to={item.to} activeOptions={{ exact: item.to === "/" }} activeProps={{ className: "text-primary after:scale-x-100" }} inactiveProps={{ className: "text-foreground after:scale-x-0" }} className="relative py-3 text-[13px] font-semibold capitalize transition-colors after:absolute after:bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-brand-red after:transition-transform hover:text-primary">{item.label}</Link>)}
          <div className="group relative py-3">
            <Link to="/products" activeProps={{ className: "text-primary" }} inactiveProps={{ className: "text-foreground" }} className="flex items-center gap-1 text-[13px] font-semibold transition hover:text-primary">Products <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" /></Link>
            <div className="invisible absolute left-1/2 top-full z-50 w-52 -translate-x-1/2 translate-y-2 border border-border bg-background p-2 opacity-0 shadow-lg transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"><ProductLinks /></div>
          </div>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a aria-label={`Call ${company.phone}`} href={company.phoneHref} className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-primary"><Phone className="size-3.5" /> Call us</a>
          <Button asChild variant="corporate" className="h-10 rounded-sm px-5 text-xs uppercase"><Link to="/contact">Enquire now <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
        <Button aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} variant="ghost" size="icon" className="size-10 lg:hidden" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
      <div className={`overflow-hidden border-t border-border bg-background transition-[max-height,opacity] duration-300 lg:hidden ${menuOpen ? "max-h-[88vh] opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0"}`}>
        <nav aria-label="Mobile navigation" className="grid max-h-[82vh] overflow-y-auto px-4 py-3 sm:px-8">
          {pageLinks.map((item) => <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)} className={`border-b border-border py-3.5 text-sm font-semibold ${pathname === item.to ? "text-primary" : "text-foreground"}`}>{item.label}</Link>)}
          <Link to="/products" onClick={() => setMenuOpen(false)} className={`flex items-center justify-between py-3.5 text-sm font-semibold ${pathname.startsWith("/products") ? "text-primary" : "text-foreground"}`}>All products</Link>
          <Button aria-expanded={productsOpen} onClick={() => setProductsOpen((open) => !open)} variant="ghost" className="h-auto justify-between px-0 py-3.5 text-sm font-semibold">Browse products <ChevronDown className={`size-4 transition-transform ${productsOpen ? "rotate-180" : ""}`} /></Button>
          {productsOpen && <ProductLinks onSelect={() => setMenuOpen(false)} />}
          <div className="grid grid-cols-2 gap-2 pt-4"><Button asChild variant="corporate" className="rounded-sm text-xs uppercase"><Link to="/contact" onClick={() => setMenuOpen(false)}>Enquire now</Link></Button><Button asChild variant="outline" className="rounded-sm text-xs"><a href={company.phoneHref}><Phone className="size-4" /> Call us</a></Button></div>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-9 md:grid-cols-2 lg:grid-cols-[1.25fr_.8fr_.8fr_1.2fr] lg:px-12 lg:py-[72px]">
        <div className="max-w-sm"><Link to="/" aria-label="Elegant Metals & Minerals — home"><img src={logoAsset.url} alt="Elegant Metals & Minerals Pvt Ltd" className="mb-5 h-[72px] w-auto max-w-[260px] bg-background object-contain p-2" /></Link><p className="text-sm leading-7 text-background/70">Billets, blooms and round bars for diverse industrial requirements.</p></div>
        <div><p className="mb-5 text-xs font-bold uppercase text-background/90">Explore</p><div className="grid gap-3">{pageLinks.map((item) => <Link key={item.to} to={item.to} className="w-fit text-sm text-background/70 transition hover:text-background">{item.label}</Link>)}<Link to="/products" className="w-fit text-sm text-background/70 transition hover:text-background">Products</Link></div></div>
        <div><p className="mb-5 text-xs font-bold uppercase text-background/90">Steel products</p><div className="grid gap-3">{products.map((product) => <Link key={product.slug} to="/products/$productSlug" params={{ productSlug: product.slug }} className="w-fit text-sm text-background/70 transition hover:text-background">{product.title}</Link>)}</div></div>
        <div><p className="mb-5 text-xs font-bold uppercase text-background/90">Contact</p><address className="mb-4 text-sm not-italic leading-7 text-background/70">{company.address}</address><a className="block w-fit py-1 text-sm text-background/70 transition hover:text-background" href={`mailto:${company.email}`}>{company.email}</a><a className="block w-fit py-1 text-sm text-background/70 transition hover:text-background" href={company.phoneHref}>{company.phone}</a></div>
      </div>
      <div className="border-t border-background/15"><div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-background/60 sm:flex-row sm:items-center sm:justify-between sm:px-9 lg:px-12"><p>© 2026 Elegant Metals & Minerals Pvt Ltd. All rights reserved.</p><a href="#top" className="w-fit py-1 text-background/75 transition hover:text-background">Back to top ↑</a></div></div>
    </footer>
  );
}