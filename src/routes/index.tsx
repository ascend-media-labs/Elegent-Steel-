import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteHeader";
import {
  ApplicationsGrid,
  BusinessApproach,
  CtaSection,
  HomeHero,
  ImageCollage,
  ImageGallery,
  ProcessSteps,
  ProductGrid,
  SectionEyebrow,
  SectionHeading,
  StatsBand,
  TickerBand,
} from "@/components/SiteParts";
import { company, imageSet } from "@/data/products";
import { companyStructuredData, pageHead } from "@/data/seo";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () =>
    pageHead(
      "Steel Billets, Blooms & Round Bars | Elegant Metals, Visakhapatnam",
      "Explore billets, blooms and round bars from Elegant Metals & Minerals Pvt Ltd in Visakhapatnam, Andhra Pradesh.",
      "/",
      companyStructuredData,
    ),
});

function HomePage() {
  return (
    <SiteLayout>
      <HomeHero />
      <TickerBand />

      {/* About intro */}
      <section className="relative overflow-hidden">
        <div className="grid-lines-dark pointer-events-none absolute inset-0" />
        <div className="shell section-y relative">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-10">
            <div>
              <div data-reveal="">
                <SectionEyebrow>About Elegant</SectionEyebrow>
              </div>
              <h2
                data-reveal=""
                style={{ "--d": "80ms" } as CSSProperties}
                className="mt-2 font-display type-h2 font-bold"
              >
                Building strength through{" "}
                <span className="text-brand-gradient">quality steel.</span>
              </h2>
              <p
                data-reveal=""
                style={{ "--d": "160ms" } as CSSProperties}
                className="mt-2.5 text-xs sm:text-sm leading-5 sm:leading-6 text-muted-foreground"
              >
                {company.name} focuses on supplying steel products to support diverse industrial and
                infrastructure requirements. Our range includes billets, blooms and round bars in a
                variety of dimensions.
              </p>
              <ul className="mt-3.5 grid gap-2">
                {[
                  "Clear communication from enquiry to supply",
                  "Help identifying the dimensions suited to your requirement",
                  "A focused range of billets, blooms and round bars",
                ].map((item, index) => (
                  <li
                    key={item}
                    data-reveal="left"
                    style={{ "--d": `${200 + index * 90}ms` } as CSSProperties}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-medium"
                  >
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-brand-red" />
                    {item}
                  </li>
                ))}
              </ul>
              <div
                data-reveal=""
                style={{ "--d": "420ms" } as CSSProperties}
                className="mt-4 flex flex-wrap gap-2.5"
              >
                <Button asChild variant="ink">
                  <Link to="/about">
                    Explore our company <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/infrastructure">
                    See our stockyard <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </div>
            <ImageCollage primary={imageSet.billets} secondary={imageSet.bundledBars} />
          </div>
          <div className="mt-6 sm:mt-8">
            <StatsBand />
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="bg-industrial">
        <div className="shell section-y">
          <SectionHeading
            label="Our product range"
            title="Steel products."
            accent="Multiple possibilities."
            description="Choose from our product categories and explore the dimensions supplied for each."
            action={
              <Button asChild variant="outline">
                <Link to="/products">
                  Browse all products <ArrowRight />
                </Link>
              </Button>
            }
          />
          <ProductGrid />
        </div>
      </section>

      {/* Why Elegant */}
      <section className="grain relative isolate overflow-hidden bg-ink-gradient text-white">
        <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-60" />
        <div className="shell section-y">
          <SectionHeading
            light
            label="A considered approach"
            title="Your reliable partner in"
            accent="steel products."
            description="Product choice, clear specifications and a responsive point of contact — focused on what matters to your requirements."
          />
          <BusinessApproach variant="dark" />
        </div>
      </section>

      {/* Gallery */}
      <section className="shell section-y">
        <SectionHeading
          label="Product photography"
          title="A closer look at"
          accent="our steel."
          description="The real steel sections and bar products shown in our stockyard photography."
        />
        <ImageGallery />
      </section>

      {/* Applications */}
      <section className="bg-industrial">
        <div className="shell section-y">
          <SectionHeading
            label="Industrial applications"
            title="Supporting diverse"
            accent="industrial requirements."
            description="Product categories to explore across a range of general industrial application areas."
          />
          <ApplicationsGrid />
        </div>
      </section>

      {/* How to enquire */}
      <section className="shell section-y">
        <SectionHeading
          label="How to enquire"
          title="From requirement to conversation"
          accent="in four steps."
          description="We focus on product dimensions, careful handling and clear communication — without unsupported credentials or claims."
          action={
            <Button asChild variant="outline">
              <Link to="/quality">
                Our quality approach <ArrowRight />
              </Link>
            </Button>
          }
        />
        <ProcessSteps />
      </section>

      <CtaSection />
    </SiteLayout>
  );
}
