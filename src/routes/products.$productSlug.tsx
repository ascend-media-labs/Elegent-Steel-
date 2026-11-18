import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { ApplicationsGrid, CtaSection, ImageGallery, PageHero, SectionEyebrow, SectionHeading, SizeGrid } from "@/components/SiteParts";
import { products } from "@/data/products";
import { companyStructuredData, pageHead } from "@/data/seo";

export const Route = createFileRoute("/products/$productSlug")({
  loader: ({ params }) => {
    const product = products.find((item) => item.slug === params.productSlug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => {
    const product = loaderData ?? products[0];
    return product ? pageHead(`${product.heading} | Elegant Metals, Visakhapatnam`, `${product.detailDescription} Available sizes: ${product.sizes.join(", ")}.`, `/products/${product.slug}`, { "@type": "Product", name: product.heading, description: product.detailDescription, category: product.category, size: product.sizes.join(", "), brand: { "@type": "Brand", name: companyStructuredData.name } }, "product") : pageHead("Steel Product | Elegant Metals & Minerals", "Explore steel products from Elegant Metals & Minerals Pvt Ltd in Visakhapatnam.", "/products");
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const product = Route.useLoaderData();
  const related = products.filter((item) => item.slug !== product.slug);
  return <div id="top"><SiteHeader/><main>
    <PageHero label={product.category} title={product.heading} description={product.detailDescription} image={product.image} breadcrumb={[{ label: "Products", to: "/products" }, { label: product.title }]}>
      <Button asChild variant="corporate" className="rounded-sm"><Link to="/contact">Request a product enquiry <ArrowRight/></Link></Button>
    </PageHero>
    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-9 sm:py-16 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-14 lg:px-12">
      <figure className="min-w-0 overflow-hidden bg-industrial"><img src={product.image} alt={product.alt} fetchPriority="high" className="aspect-[1.35/1] w-full object-cover"/></figure>
      <div><SectionEyebrow>PRODUCT OVERVIEW</SectionEyebrow><h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">{product.heading}, for your next requirement.</h2><p className="mt-5 text-sm leading-7 text-muted-foreground">{product.detailDescription}</p><p className="mt-3 text-sm leading-7 text-muted-foreground">Share the product size and quantity you need, and contact our team to discuss your requirements.</p><div className="mt-6 flex items-start gap-3 border-t border-border pt-5"><Check className="mt-0.5 size-4 shrink-0 text-brand-red"/><p className="text-sm font-semibold">Available in the listed dimensions</p></div><Button asChild variant="corporate" className="mt-6 rounded-sm"><Link to="/contact">Enquire about {product.title} <ArrowRight/></Link></Button></div>
    </section>
    <section className="bg-industrial"><div className="mx-auto max-w-7xl px-5 py-12 sm:px-9 sm:py-16 lg:px-12"><SectionHeading label="Available dimensions" title={`Explore ${product.title.toLowerCase()} sizes.`} description="Contact us to discuss a listed dimension for your requirements."/><SizeGrid sizes={product.sizes}/>{product.slug === "round-bars" && <p className="mt-4 text-xs leading-6 text-muted-foreground">The stated range is 20 mm to 380 mm. Ask us about the sizes you are interested in.</p>}</div></section>
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-9 sm:py-16 lg:px-12"><div className="grid gap-9 lg:grid-cols-[.7fr_1.3fr] lg:items-start"><SectionHeading label="Industrial applications" title="A range of product applications." description="Product categories suited to various general industrial requirements."/><ApplicationsGrid/></div></section>
    {product.slug === "round-bars" && <section className="bg-foreground"><div className="mx-auto max-w-7xl px-5 py-12 sm:px-9 sm:py-16 lg:px-12"><SectionHeading label="Round bar photography" title="A closer look at round steel products." light/><ImageGallery masonry/></div></section>}
    <section className="bg-industrial"><div className="mx-auto max-w-7xl px-5 py-12 sm:px-9 sm:py-16 lg:px-12"><SectionHeading label="Related product categories" title="Explore more steel products."/><div className="grid gap-4 sm:grid-cols-2">{related.map((item)=><Link key={item.slug} to="/products/$productSlug" params={{ productSlug: item.slug }} className="group flex min-w-0 items-center gap-4 border border-border bg-background p-3 transition hover:shadow-md"><img src={item.image} alt="" loading="lazy" className="size-[92px] shrink-0 object-cover"/><span className="min-w-0 flex-1"><span className="block font-display text-lg font-bold">{item.heading}</span><span className="mt-1 block line-clamp-2 text-xs leading-5 text-muted-foreground">{item.description}</span></span><ArrowRight className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-1"/></Link>)}</div></div></section>
    <CtaSection title={`Ask about ${product.title.toLowerCase()}.`}/>
  </main><SiteFooter/></div>;
}