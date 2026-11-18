import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, PackageCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { CtaSection, ImageGallery, PageHero, ProductGrid, SectionEyebrow, SectionHeading } from "@/components/SiteParts";
import { imageSet } from "@/data/products";
import { pageHead } from "@/data/seo";

export const Route = createFileRoute("/infrastructure")({ component: InfrastructurePage, head: () => pageHead("Steel Stockyard & Product Photography | Elegant Metals", "Explore real steel product and stockyard photographs from Elegant Metals & Minerals Pvt Ltd.", "/infrastructure") });

function InfrastructurePage() {
  return <div id="top"><SiteHeader/><main>
    <PageHero label="Product photography" title="A closer look at the steel we supply." description="Explore photographs of steel products in our stockyard. The gallery shows actual products—not factory or machinery claims." image={imageSet.blooms.src} breadcrumb={[{ label: "Infrastructure" }]}><Button asChild variant="hero" className="rounded-sm"><Link to="/products">Explore product categories <ArrowRight/></Link></Button></PageHero>
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-9 sm:py-16 lg:px-12"><div className="grid items-end gap-5 md:grid-cols-[minmax(0,1fr)_auto]"><SectionHeading label="Company photography" title="Steel products in the stockyard." description="View supplied photos of billets, blooms and round bars."/><span className="mb-9 hidden items-center gap-2 text-xs font-semibold text-muted-foreground sm:flex"><Camera className="size-4 text-brand-red"/>Actual company photographs</span></div><ImageGallery masonry/></section>
    <section className="bg-industrial"><div className="mx-auto grid max-w-7xl gap-7 px-5 py-12 sm:px-9 sm:py-16 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-12 lg:px-12"><div><SectionEyebrow>PRODUCT HANDLING & PRESENTATION</SectionEyebrow><h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">Steel products, presented as they are.</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">The supplied photographs show steel products arranged in an outdoor stockyard setting. Get in touch to ask about specific products and dimensions.</p><Button asChild variant="link" className="mt-3 h-10 justify-start px-0"><Link to="/products">View available categories <ArrowRight/></Link></Button></div><div className="grid grid-cols-2 gap-3">{[{label:"Steel billets",photo:imageSet.billets},{label:"Steel blooms",photo:imageSet.blooms},{label:"Steel round bars",photo:imageSet.roundBars},{label:"Bundled round bars",photo:imageSet.bundledBars}].map((item)=><article key={item.label} className="relative min-w-0 overflow-hidden bg-background"><img src={item.photo.src} alt={item.photo.alt} loading="lazy" className="aspect-square w-full object-cover"/><span className="absolute bottom-0 inset-x-0 bg-foreground/80 px-3 py-2 text-xs font-semibold text-background">{item.label}</span></article>)}</div></div></section>
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-9 sm:py-16 lg:px-12"><SectionHeading label="Product categories" title="Explore the steel product range."/><ProductGrid/></section>
    <CtaSection title="Need more information about a steel product?" description="Share your requirements, product size and quantity with our team."/>
  </main><SiteFooter/></div>;
}