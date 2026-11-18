import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { SiteLayout } from "@/components/SiteHeader";
import {
  CompanyContactStrip,
  ContactForm,
  PageHero,
  SectionEyebrow,
  SectionHeading,
} from "@/components/SiteParts";
import { company, enquiryProducts, imageSet } from "@/data/products";
import { companyStructuredData, pageHead } from "@/data/seo";

type ContactSearch = { product?: string };

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch =>
    typeof search["product"] === "string" && enquiryProducts.includes(search["product"])
      ? { product: search["product"] }
      : {},
  component: ContactPage,
  head: () =>
    pageHead(
      "Contact Elegant Metals | Visakhapatnam Steel Enquiries",
      "Call or email Elegant Metals & Minerals in Visakhapatnam about billets, blooms, round bars and product dimensions.",
      "/contact",
      {
        "@type": "ContactPage",
        name: "Contact Elegant Metals & Minerals Pvt Ltd",
        mainEntity: companyStructuredData,
      },
    ),
});

function ContactPage() {
  const { product } = Route.useSearch();

  return (
    <SiteLayout>
      <PageHero
        label="Contact our team"
        title="Let's discuss your"
        accent="requirements."
        description="Get in touch about billets, blooms, round bars or a specific steel product dimension."
        image={imageSet.bundledBars.src}
        breadcrumb={[{ label: "Contact" }]}
      />

      <section className="shell relative z-10 -mt-6 sm:-mt-8">
        <CompanyContactStrip />
      </section>

      <section className="shell section-y">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-8">
          <div
            data-reveal=""
            className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-[0_30px_60px_-40px] shadow-ink/40 sm:p-6 lg:p-7"
          >
            <SectionHeading
              label="Product enquiry"
              title="Tell us what"
              accent="you're looking for."
              description="Complete the form and your email app will prepare a message to our team."
            />
            <ContactForm key={product ?? "none"} defaultProduct={product ?? ""} />
          </div>

          <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <div className="grain relative isolate overflow-hidden rounded-2xl bg-ink-gradient p-5 text-white sm:p-6">
              <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-60" />
              <div data-reveal="">
                <SectionEyebrow light>Get in touch</SectionEyebrow>
              </div>
              <h2
                data-reveal=""
                style={{ "--d": "80ms" } as CSSProperties}
                className="mt-2 font-display text-xl font-bold leading-tight sm:text-2xl"
              >
                Your steel requirements,{" "}
                <span className="text-ember-gradient">directly to our team.</span>
              </h2>
              <p
                data-reveal=""
                style={{ "--d": "160ms" } as CSSProperties}
                className="mt-2 text-xs sm:text-sm leading-5 sm:leading-6 text-white/60"
              >
                Share the product, dimensions and quantity you are interested in so the discussion
                can focus on your requirements.
              </p>
              <div className="mt-8 grid gap-2">
                <a
                  href={company.phoneHref}
                  className="group flex items-center gap-4 rounded-2xl bg-white/[0.06] p-4 transition-colors hover:bg-white/10"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-ember to-brand-red">
                    <Phone className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                      Phone
                    </span>
                    <span className="mt-0.5 block font-display text-lg font-bold tabular-nums">
                      {company.phone}
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className="group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-white/10"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10">
                    <Mail className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                      Email
                    </span>
                    <span className="mt-0.5 block break-all text-sm font-semibold">
                      {company.email}
                    </span>
                  </span>
                </a>
              </div>
              <p className="mt-6 flex items-start gap-3 border-t border-white/10 pt-6 text-xs leading-6 text-white/55">
                <Clock3 className="mt-0.5 size-4 shrink-0 text-brand-ember" />
                Please contact us directly to discuss your requirements.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-industrial">
        <div className="shell section-y">
          <SectionHeading
            label="Our location"
            title="Find us at"
            accent="IDA PedaGantyada."
            description={company.address}
            action={
              <a
                href={company.directions}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-ink-2"
              >
                <MapPin className="size-4" />
                Get directions
                <ArrowUpRight className="size-4" />
              </a>
            }
          />
          <div
            data-reveal="clip"
            className="overflow-hidden rounded-[2rem] border border-border bg-card p-2 shadow-[0_50px_100px_-60px] shadow-ink/50"
          >
            <iframe
              title="Map showing Plot No. 4, IDA PedaGantyada, Visakhapatnam, Andhra Pradesh 530022, India"
              src={`https://maps.google.com/maps?q=${encodeURIComponent("Plot No. 4, IDA PedaGantyada, Visakhapatnam, Andhra Pradesh 530022, India")}&output=embed`}
              className="h-[320px] w-full rounded-[1.5rem] border-0 grayscale-[35%] sm:h-[440px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
