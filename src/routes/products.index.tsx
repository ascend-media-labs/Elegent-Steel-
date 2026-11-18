import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { CtaSection, PageHero, ProductGrid, SectionHeading, SizeGrid } from "@/components/SiteParts";
import { company, imageSet, products } from "@/data/products";
import { companyStructuredData, pageHead } from "@/data/seo";

export const Route = createFileRoute("/products/")({
  component: ProductsPage,
  head: () => pageHead(
    "Steel Products | Billets, Blooms & Round Bars in Visakhapatnam",
    "Explore steel billets, blooms and round bars from Elegant Metals & Minerals Pvt Ltd in Visakhapatnam, with listed product dimensions.",
    "/products",
    {
      "@type": "CollectionPage",
      name: "Steel Products from Elegant Metals & Minerals",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Product",
            name: product.heading,
            description: product.detailDescription,
            category: product.category,
            brand: { "@type": "Brand", name: companyStructuredData.name },
          },
        })),
      },
    },
  ),
});

function ProductsPage() {
  return <div id="top"><SiteHeader/><main><PageHero label="Product catalogue" title="Steel products for a range of applications." description="Explore our billets, blooms and round bars, and the dimensions provided for each category." image={imageSet.blooms.src} breadcrumb={[{ label: "Products", to: "/products" }]}><Button asChild variant="corporate" className="rounded-sm"><Link to="/contact">Ask about availability <ArrowRight/></Link></Button></PageHero>
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-9 sm:py-20 lg:px-12"><SectionHeading label="Available categories" title="Explore the steel product range." description="Follow a product to see its range and product-specific information."/><ProductGrid/></section>
    <section className="bg-industrial"><div className="mx-auto max-w-7xl px-5 py-12 sm:px-9 sm:py-20 lg:px-12"><SectionHeading label="Product dimensions" title="Compare available sizes." description="Ask our team about the product dimensions that suit your requirements."/><div className="grid gap-6 lg:grid-cols-3">{products.map((product)=><article key={product.slug} className="min-w-0 border border-border bg-background p-5 sm:p-6"><div className="mb-4 flex items-start justify-between gap-3"><h3 className="font-display text-xl font-bold">{product.heading}</h3><span className="text-[11px] font-semibold text-muted-foreground">{product.sizes.length===1?"SIZE RANGE":"SIZES"}</span></div><SizeGrid sizes={product.sizes}/><Button asChild variant="link" className="mt-4 h-9 justify-start px-0 text-xs font-semibold"><Link to="/products/$productSlug" params={{ productSlug: product.slug }}>View {product.title} <ArrowRight/></Link></Button></article>)}</div></div></section>
    <CtaSection title="Need dimensions or supply information?" description="Get in touch with the product and size you're interested in."/></main><SiteFooter/></div>;
}