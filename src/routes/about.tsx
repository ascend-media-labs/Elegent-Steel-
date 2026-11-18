import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck, PackageCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteHeader";
import {
  ApplicationsGrid,
  BusinessApproach,
  CtaSection,
  ImageCollage,
  PageHero,
  ProductGrid,
  SectionEyebrow,
  SectionHeading,
  StatsBand,
} from "@/components/SiteParts";
import { reveal, spotlight } from "@/components/motion";
import { imageSet } from "@/data/products";
import { companyStructuredData, pageHead } from "@/data/seo";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    pageHead(
      "About Elegant Metals | Steel Products in Visakhapatnam",
      "Learn about Elegant Metals & Minerals Pvt Ltd in Visakhapatnam and explore its billets, blooms and round bars.",
      "/about",
      {
        "@type": "AboutPage",
        name: "About Elegant Metals & Minerals Pvt Ltd",
        about: companyStructuredData,
      },
    ),
});

const focusAreas = [
  { icon: PackageCheck, title: "Product categories", text: "Billets, blooms and round bars." },
  {
    icon: Truck,
    title: "Supply requirements",
    text: "Enquiries considered around the requested product and dimensions.",
  },
  {
    icon: CircleCheck,
    title: "Customer commitment",
    text: "Professional communication and dependable business relationships.",
  },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        label="About Elegant"
        title="Steel products."
        accent="Thoughtfully supplied."
        description="An industrial steel products business focused on billets, blooms, round bars and responsive customer service."
        image={imageSet.billets.src}
        breadcrumb={[{ label: "About us" }]}
      >
        <Button asChild variant="corporate" size="lg">
          <Link to="/contact">
            Discuss your requirements <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      <section className="shell section-y">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
          <ImageCollage primary={imageSet.blooms} secondary={imageSet.roundBars} />
          <div>
            <div data-reveal="">
              <SectionEyebrow>Who we are</SectionEyebrow>
            </div>
            <h2
              data-reveal=""
              style={{ "--d": "80ms" } as CSSProperties}
              className="mt-2 font-display type-h2 font-bold"
            >
              Built around your <span className="text-brand-gradient">steel requirements.</span>
            </h2>
            <p
              data-reveal=""
              style={{ "--d": "160ms" } as CSSProperties}
              className="mt-2.5 text-xs sm:text-sm leading-5 sm:leading-6 text-muted-foreground"
            >
              Elegant Metals &amp; Minerals Pvt Ltd is focused on supplying quality steel products
              to support diverse industrial and infrastructure requirements. The product range
              includes billets, blooms and round bars available in a variety of dimensions.
            </p>
            <p
              data-reveal=""
              style={{ "--d": "220ms" } as CSSProperties}
              className="mt-2 text-xs sm:text-sm leading-5 sm:leading-6 text-muted-foreground"
            >
              We value clear enquiries, dependable communication and a professional relationship
              throughout the product selection process.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-3.5 sm:mt-10 md:grid-cols-3">
          {focusAreas.map(({ icon: Icon, title, text }, index) => (
            <article
              key={title}
              {...reveal(index, undefined, 110)}
              onPointerMove={spotlight}
              className="spotlight group relative overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px] hover:shadow-ink/40"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-accent text-brand-purple transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-brand-indigo group-hover:to-brand-purple group-hover:text-white">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold sm:text-lg">{title}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                {text}
              </p>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-brand-purple to-brand-red transition-all duration-700 group-hover:w-full" />
            </article>
          ))}
        </div>
      </section>

      <section className="grain relative isolate overflow-hidden bg-ink-gradient text-white">
        <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-60" />
        <div className="shell section-y">
          <SectionHeading
            light
            label="How we work"
            title="A practical,"
            accent="customer-focused approach."
            description="We keep the conversation focused on products, dimensions, availability and the information customers need."
          />
          <BusinessApproach variant="dark" />
          <div className="mt-6 sm:mt-8">
            <StatsBand dark />
          </div>
        </div>
      </section>

      <section className="shell section-y">
        <SectionHeading
          label="Where our products fit"
          title="Supporting a range of"
          accent="industrial needs."
          description="Common application areas associated with these product categories."
        />
        <ApplicationsGrid />
      </section>

      <section className="bg-industrial">
        <div className="shell section-y">
          <SectionHeading
            label="Steel product categories"
            title="Explore the"
            accent="range."
            action={
              <Button asChild variant="outline">
                <Link to="/products">
                  All products <ArrowRight />
                </Link>
              </Button>
            }
          />
          <ProductGrid />
        </div>
      </section>

      <CtaSection title="Let's talk about your steel product requirements." />
    </SiteLayout>
  );
}
