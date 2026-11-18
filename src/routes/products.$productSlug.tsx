import type { CSSProperties } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteHeader";
import {
  ApplicationsGrid,
  CtaSection,
  ImageGallery,
  PageHero,
  SectionEyebrow,
  SectionHeading,
  SizeGrid,
} from "@/components/SiteParts";
import { reveal } from "@/components/motion";
import { company, products } from "@/data/products";
import { companyStructuredData, pageHead } from "@/data/seo";

export const Route = createFileRoute("/products/$productSlug")({
  loader: ({ params }) => {
    const product = products.find((item) => item.slug === params.productSlug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => {
    const product = loaderData ?? products[0];
    return product
      ? pageHead(
          `${product.heading} | Elegant Metals, Visakhapatnam`,
          `${product.detailDescription} Available sizes: ${product.sizes.join(", ")}.`,
          `/products/${product.slug}`,
          {
            "@type": "Product",
            name: product.heading,
            description: product.detailDescription,
            category: product.category,
            size: product.sizes.join(", "),
            brand: { "@type": "Brand", name: companyStructuredData.name },
          },
          "product",
        )
      : pageHead(
          "Steel Product | Elegant Metals & Minerals",
          "Explore steel products from Elegant Metals & Minerals Pvt Ltd in Visakhapatnam.",
          "/products",
        );
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const product = Route.useLoaderData();
  const related = products.filter((item) => item.slug !== product.slug);
  const isRange = product.sizes.length === 1;

  return (
    <SiteLayout>
      <PageHero
        label={product.category}
        title={product.heading}
        description={product.detailDescription}
        image={product.image}
        breadcrumb={[{ label: "Products", to: "/products" }, { label: product.title }]}
        meta={[
          { label: "Category", value: product.category },
          {
            label: isRange ? "Diameter range" : "Listed sizes",
            value: isRange ? (product.sizes[0] ?? "") : `${product.sizes.length} sections`,
          },
        ]}
      >
        <Button asChild variant="corporate" size="lg">
          <Link to="/contact" search={{ product: product.title }}>
            Request a product enquiry <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      <section className="shell section-y">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-8">
          <figure
            data-reveal="clip"
            className="group relative overflow-hidden rounded-xl border border-border bg-industrial shadow-sm"
          >
            <img
              src={product.image}
              alt={product.alt}
              className="aspect-[16/10] max-h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <figcaption className="glass absolute bottom-2.5 left-2.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white">
              {product.heading} — stockyard photograph
            </figcaption>
          </figure>

          <div className="lg:sticky lg:top-24">
            <div data-reveal="">
              <SectionEyebrow>Product overview</SectionEyebrow>
            </div>
            <h2
              data-reveal=""
              style={{ "--d": "80ms" } as CSSProperties}
              className="mt-2 font-display type-h2 font-bold"
            >
              {product.heading},{" "}
              <span className="text-brand-gradient">for your next requirement.</span>
            </h2>
            <p
              data-reveal=""
              style={{ "--d": "160ms" } as CSSProperties}
              className="mt-2.5 text-xs sm:text-sm leading-5 sm:leading-6 text-muted-foreground"
            >
              {product.description}
            </p>

            <div
              {...reveal(3)}
              className="mt-4 overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="flex items-center justify-between border-b border-border bg-industrial px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                <span>Specification</span>
                <span>{isRange ? "Range" : "Sizes"}</span>
              </div>
              <dl className="divide-y divide-border">
                <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm">
                  <dt className="text-muted-foreground">Category</dt>
                  <dd className="text-right font-semibold">{product.category}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 px-5 py-3.5 text-sm">
                  <dt className="text-muted-foreground">Dimensions</dt>
                  <dd className="flex flex-wrap justify-end gap-1.5">
                    {product.sizes.map((size) => (
                      <span
                        key={size}
                        className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold tabular-nums text-brand-purple"
                      >
                        {size}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm">
                  <dt className="text-muted-foreground">Supplied from</dt>
                  <dd className="text-right font-semibold">Visakhapatnam</dd>
                </div>
              </dl>
            </div>

            <p
              {...reveal(4)}
              className="mt-3 flex items-start gap-2.5 text-xs sm:text-sm leading-5 sm:leading-6 text-muted-foreground"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-brand-red" />
              Share the product size and quantity you need, and our team will discuss your
              requirements.
            </p>
            <div {...reveal(5)} className="mt-3.5 flex flex-wrap gap-2">
              <Button asChild variant="corporate">
                <Link to="/contact" search={{ product: product.title }}>
                  Enquire about {product.title.toLowerCase()} <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href={company.phoneHref}>
                  <Phone /> Call
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-industrial">
        <div className="shell section-y">
          <SectionHeading
            label="Available dimensions"
            title={`Explore ${product.title.toLowerCase()}`}
            accent="sizes."
            description={
              isRange
                ? "The stated range is 20 mm to 380 mm. Ask us about the diameters you are interested in."
                : "Contact us to discuss a listed dimension for your requirements."
            }
          />
          <SizeGrid sizes={product.sizes} />
        </div>
      </section>

      <section className="shell section-y">
        <SectionHeading
          label="Industrial applications"
          title="A range of"
          accent="product applications."
          description="Product categories suited to various general industrial requirements."
        />
        <ApplicationsGrid />
      </section>

      {product.slug === "round-bars" && (
        <section className="grain relative isolate overflow-hidden bg-ink-gradient">
          <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-60" />
          <div className="shell section-y">
            <SectionHeading
              light
              label="Round bar photography"
              title="A closer look at"
              accent="round steel."
            />
            <ImageGallery masonry />
          </div>
        </section>
      )}

      <section className="bg-industrial">
        <div className="shell section-y">
          <SectionHeading
            label="Related product categories"
            title="Explore more"
            accent="steel products."
          />
          <div className="grid gap-3.5 md:grid-cols-2">
            {related.map((item, index) => (
              <Link
                key={item.slug}
                to="/products/$productSlug"
                params={{ productSlug: item.slug }}
                {...reveal(index, undefined, 120)}
                className="group relative flex min-h-[170px] sm:min-h-[190px] items-end overflow-hidden rounded-xl border border-border bg-ink p-4 text-white sm:p-5 shadow-sm"
              >
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-85"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
                <span className="relative flex w-full items-end justify-between gap-3">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/55">
                      {item.category}
                    </span>
                    <span className="mt-1 block font-display text-lg font-bold sm:text-xl">
                      {item.heading}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-white/65">
                      {item.sizes.join(" · ")}
                    </span>
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:rotate-[-45deg]">
                    <ArrowRight className="size-4" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title={`Ask about ${product.title.toLowerCase()}.`} product={product.title} />
    </SiteLayout>
  );
}
