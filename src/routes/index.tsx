import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronRight, PackageCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { ApplicationsGrid, BusinessApproach, CompanyContactStrip, CtaSection, HomeHero, ImageGallery, ProductGrid, SectionEyebrow, SectionHeading } from "@/components/SiteParts";
import { company, imageSet } from "@/data/products";
import { pageHead } from "@/data/seo";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => pageHead("Elegant Metals & Minerals | Billets, Blooms & Round Bars", "Explore steel billets, blooms and round bars from Elegant Metals & Minerals Pvt Ltd, Visakhapatnam.", "/"),
});

function HomePage() {
  return <div id="top" className="min-h-screen"><SiteHeader/><main>
    <HomeHero/>
    <section className="border-b border-border bg-background"><div className="mx-auto max-w-7xl px-5 py-5 sm:px-9 lg:px-12"><CompanyContactStrip/></div></section>
    <section className="mx-auto grid max-w-7xl gap-9 px-5 py-14 sm:px-9 sm:py-20 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-16 lg:px-12 lg:py-24">
      <div><SectionEyebrow>ABOUT ELEGANT</SectionEyebrow><h2 className="mt-4 max-w-xl font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[46px]">Building strength through quality steel.</h2><p className="mt-5 text-sm leading-7 text-muted-foreground">{company.name} focuses on supplying steel products to support diverse industrial and infrastructure requirements. Our range includes billets, blooms and round bars in a variety of dimensions.</p><p className="mt-3 text-sm leading-7 text-muted-foreground">We focus on clear communication, product availability and helping you identify the dimensions suited to your requirements.</p><Button asChild variant="link" className="mt-3 h-10 justify-start px-0 text-sm font-semibold text-primary"><Link to="/about">Explore our company <ArrowRight/></Link></Button></div>
      <Link to="/infrastructure" aria-label="See our stockyard photographs" className="group relative block aspect-[1.3/1] min-h-56 overflow-hidden bg-industrial"><img src={imageSet.billets.src} alt={imageSet.billets.alt} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"/><span className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-gradient-to-t from-foreground/80 to-transparent p-5 pt-12 text-sm font-semibold text-background"><span>Steel products, photographed at our stockyard</span><ChevronRight/></span></Link>
    </section>
    <section className="bg-industrial"><div className="mx-auto max-w-7xl px-5 py-14 sm:px-9 sm:py-20 lg:px-12 lg:py-24"><div className="grid items-end gap-5 md:grid-cols-[minmax(0,1fr)_auto]"><SectionHeading label="Our product range" title="Steel products. Multiple possibilities." description="Choose from our available product categories and explore the dimensions supplied."/><Button asChild variant="outline" className="mb-9 hidden rounded-sm bg-background sm:inline-flex"><Link to="/products">Browse all products <ArrowRight/></Link></Button></div><ProductGrid/><Button asChild variant="outline" className="mt-6 w-full rounded-sm bg-background sm:hidden"><Link to="/products">Browse all products <ArrowRight/></Link></Button></div></section>
    <section className="bg-foreground"><div className="mx-auto max-w-7xl px-5 py-14 sm:px-9 sm:py-20 lg:px-12 lg:py-24"><SectionHeading label="A considered approach" title="Your reliable partner in steel products." description="Product choice, clear specifications and a responsive point of contact—focused on what matters to your requirements." light/><BusinessApproach variant="dark"/></div></section>
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-9 sm:py-20 lg:px-12 lg:py-24"><SectionHeading label="Product photography" title="A closer look at our steel products." description="Explore the real steel sections and bar products shown in our stockyard photography."/><ImageGallery/></section>
    <section className="bg-industrial"><div className="mx-auto max-w-7xl px-5 py-14 sm:px-9 sm:py-20 lg:px-12 lg:py-24"><SectionHeading label="Industrial applications" title="Supporting diverse industrial requirements." description="Product categories to explore across a range of general industrial application areas."/><ApplicationsGrid/></div></section>
    <section className="grid items-center gap-6 bg-background px-5 py-12 sm:px-9 md:grid-cols-[minmax(0,1fr)_minmax(190px,auto)] md:gap-10 md:py-16 lg:px-12"><div className="mx-auto w-full max-w-7xl md:col-span-2"><div className="grid items-center gap-7 md:grid-cols-[minmax(0,1fr)_minmax(200px,auto)]"><div><SectionEyebrow>QUALITY & CUSTOMER COMMITMENT</SectionEyebrow><h2 className="mt-3 max-w-2xl font-display text-2xl font-bold leading-tight sm:text-3xl">Focused on requirements, attentive to product quality.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">We focus on product dimensions, careful handling, clear communication and professional customer relationships—without unsupported credentials or claims.</p></div><div className="flex flex-wrap gap-3"><Button asChild variant="outline" className="rounded-sm"><Link to="/quality">Our quality approach <ArrowRight/></Link></Button><Button asChild variant="corporate" className="rounded-sm"><Link to="/contact">Talk to our team <ArrowRight/></Link></Button></div></div></div></section>
    <CtaSection/>
  </main><SiteFooter/></div>;
}