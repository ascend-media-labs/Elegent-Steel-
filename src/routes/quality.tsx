import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ClipboardCheck, MessageSquareText, Ruler } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteHeader";
import {
  CtaSection,
  PageHero,
  ProcessSteps,
  SectionEyebrow,
  SectionHeading,
} from "@/components/SiteParts";
import { reveal, spotlight } from "@/components/motion";
import { imageSet, products } from "@/data/products";
import { companyStructuredData, pageHead } from "@/data/seo";

export const Route = createFileRoute("/quality")({
  component: QualityPage,
  head: () =>
    pageHead(
      "Product Dimensions & Enquiries | Elegant Metals",
      "Review listed billet, bloom and round bar dimensions from Elegant Metals & Minerals, then contact the team with your requirements.",
      "/quality",
      {
        "@type": "WebPage",
        name: "Product Dimensions and Enquiries",
        about: companyStructuredData,
      },
    ),
});

const approach = [
  {
    icon: ClipboardCheck,
    title: "Product requirements",
    text: "Start with the steel product category and the details that matter to your requirements.",
  },
  {
    icon: Ruler,
    title: "Dimensions",
    text: "The available sizes are presented clearly so you can identify the dimensions that interest you.",
  },
  {
    icon: MessageSquareText,
    title: "Clear communication",
    text: "Share your product and quantity requirements directly with our team.",
  },
];

function QualityPage() {
  return (
    <SiteLayout>
      <PageHero
        label="Quality & customer commitment"
        title="Committed to quality."
        accent="Focused on reliability."
        description="A considered approach to product dimensions, handling and customer communication."
        image={imageSet.roundBars.src}
        breadcrumb={[{ label: "Quality" }]}
      />

      <section className="shell section-y">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div data-reveal="">
              <SectionEyebrow>Our quality approach</SectionEyebrow>
            </div>
            <h2
              data-reveal=""
              style={{ "--d": "80ms" } as CSSProperties}
              className="mt-2 font-display type-h2 font-bold"
            >
              Attention to the details{" "}
              <span className="text-brand-gradient">behind each enquiry.</span>
            </h2>
            <p
              data-reveal=""
              style={{ "--d": "160ms" } as CSSProperties}
              className="mt-2.5 text-xs sm:text-sm leading-5 sm:leading-6 text-muted-foreground"
            >
              We focus on the product category and dimensional requirements communicated by each
              customer. Our approach centres on clear information, professional communication and a
              dependable business relationship.
            </p>
            <p
              data-reveal=""
              style={{ "--d": "220ms" } as CSSProperties}
              className="mt-3 rounded-xl border-l-4 border-brand-red bg-industrial p-3.5 text-xs sm:text-sm leading-5 sm:leading-6 text-muted-foreground"
            >
              Formal certificates, testing facilities and product specifications not listed here are
              not assumed. Contact our team for information about a specific enquiry.
            </p>
            <div data-reveal="" style={{ "--d": "280ms" } as CSSProperties} className="mt-4">
              <Button asChild variant="corporate">
                <Link to="/contact">
                  Discuss your requirements <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-3">
            {approach.map(({ icon: Icon, title, text }, i) => (
              <article
                key={title}
                {...reveal(i, "right", 120)}
                onPointerMove={spotlight}
                className="spotlight group relative flex gap-4 overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px] hover:shadow-ink/40"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-brand-purple transition-all duration-500 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-brand-indigo group-hover:to-brand-purple group-hover:text-white">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-base sm:text-lg font-bold">{title}</h3>
                    <span className="font-display text-2xl font-bold text-foreground/[0.08]">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                    {text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-industrial">
        <div className="shell section-y">
          <SectionHeading
            label="Product dimensions"
            title="Explore the sizes listed"
            accent="for each product."
            description="Enquire about the product and dimensions that match your requirements."
            action={
              <Button asChild variant="outline">
                <Link to="/products">
                  View all products <ArrowRight />
                </Link>
              </Button>
            }
          />
          <div className="grid gap-3.5 lg:grid-cols-3">
            {products.map((product, index) => (
              <article
                key={product.slug}
                {...reveal(index, undefined, 120)}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative h-28 overflow-hidden">
                  <img
                    src={product.image}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent opacity-80" />
                  <h3 className="absolute bottom-2.5 left-3 font-display text-base font-bold text-white">
                    {product.heading}
                  </h3>
                </div>
                <div className="flex flex-1 flex-col p-3 sm:p-3.5">
                  <ul className="grid gap-1.5">
                    {product.sizes.map((size) => (
                      <li
                        key={size}
                        className="flex items-center justify-between rounded-lg bg-industrial px-3 py-1.5 text-xs"
                      >
                        <span className="flex items-center gap-1.5 text-muted-foreground">
                          <Ruler className="size-3 text-brand-red" /> Size
                        </span>
                        <span className="font-display font-bold tabular-nums">{size}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/products/$productSlug"
                    params={{ productSlug: product.slug }}
                    className="mt-auto flex items-center justify-between pt-3 text-xs font-semibold transition-colors after:absolute after:inset-0 group-hover:text-brand-red"
                  >
                    View dimensions
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section-y">
        <SectionHeading
          label="Our commitment"
          title="Responsive, professional"
          accent="communication."
          description="We welcome enquiries that include a product category, preferred dimensions and quantity, so our team can better understand your requirements."
        />
        <ProcessSteps />
      </section>

      <CtaSection
        title="Questions about a product or dimension?"
        description="Contact us to discuss the product details relevant to your enquiry."
      />
    </SiteLayout>
  );
}
