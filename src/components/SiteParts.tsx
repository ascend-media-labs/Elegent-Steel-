import { useCallback, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  Check,
  CircleCheck,
  Cog,
  Construction,
  Expand,
  Factory,
  Layers3,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  Ruler,
  Send,
  Warehouse,
  Wrench,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CountUp, Marquee, SplitWords, reveal, spotlight } from "@/components/motion";
import {
  applicationAreas,
  catalogueStats,
  company,
  enquiryProducts,
  galleryImages,
  imageSet,
  products,
  tickerItems,
  type Product,
} from "@/data/products";

type SitePath = "/" | "/about" | "/products" | "/infrastructure" | "/quality" | "/contact";
type GalleryImage = (typeof galleryImages)[number];

const areaIcons: Record<string, LucideIcon> = {
  Boxes,
  Building2,
  Cog,
  Construction,
  Factory,
  Layers3,
  PackageCheck,
  Warehouse,
  Wrench,
};

/* -------------------------------------------------------------------------- */
/*  Typography                                                                */
/* -------------------------------------------------------------------------- */

export function SectionEyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.24em] ${
        light ? "text-white/70" : "text-brand-purple"
      }`}
    >
      <span className="relative flex size-2">
        <span className="absolute inset-0 rounded-full bg-brand-red" />
        <span className="pulse-ring absolute inset-0 rounded-full bg-brand-red/60" />
      </span>
      {children}
    </p>
  );
}

export function SectionHeading({
  label,
  title,
  accent,
  description,
  light = false,
  align = "left",
  action,
}: {
  label: string;
  title: string;
  accent?: string;
  description?: string;
  light?: boolean;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <div
      className={`mb-4 flex flex-col gap-3 sm:mb-6 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={centered ? "max-w-3xl" : "max-w-3xl"}>
        <div data-reveal="">
          <SectionEyebrow light={light}>{label}</SectionEyebrow>
        </div>
        <h2
          data-reveal=""
          style={{ "--d": "80ms" } as CSSProperties}
          className={`mt-1.5 font-display type-h2 font-bold ${
            light ? "text-white" : "text-foreground"
          }`}
        >
          {title}
          {accent && (
            <>
              {" "}
              <span className={light ? "text-ember-gradient" : "text-brand-gradient"}>
                {accent}
              </span>
            </>
          )}
        </h2>
        {description && (
          <p
            data-reveal=""
            style={{ "--d": "160ms" } as CSSProperties}
            className={`mt-1.5 max-w-2xl text-xs leading-5 sm:text-sm sm:leading-6 ${centered ? "mx-auto" : ""} ${
              light ? "text-white/65" : "text-muted-foreground"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && (
        <div data-reveal="" style={{ "--d": "200ms" } as CSSProperties} className="shrink-0">
          {action}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Heroes                                                                    */
/* -------------------------------------------------------------------------- */

export function Breadcrumbs({ items }: { items: { label: string; to?: SitePath }[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="glass fade-up inline-flex flex-wrap items-center gap-2 rounded-full px-4 py-1.5 text-xs text-white/70"
    >
      <Link to="/" className="transition-colors hover:text-white">
        Home
      </Link>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-2">
          <span aria-hidden="true" className="text-white/30">
            /
          </span>
          {item.to ? (
            <Link to={item.to} className="transition-colors hover:text-white">
              {item.label}
            </Link>
          ) : (
            <span aria-current="page" className="font-semibold text-white">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

function HeroBackdrop({ image }: { image: string }) {
  return (
    <>
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src={image}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="ken-burns size-full object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <div className="orb pointer-events-none absolute -right-32 top-1/4 -z-10 size-[420px] rounded-full bg-brand-purple/35 blur-[120px]" />
    </>
  );
}

function ScrollCue({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50 ${className}`}
    >
      <span className="relative h-10 w-px overflow-hidden bg-white/15">
        <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-white" />
      </span>
      Scroll
    </span>
  );
}

export function PageHero({
  label,
  title,
  accent,
  description,
  image,
  breadcrumb,
  children,
  meta,
}: {
  label: string;
  title: string;
  accent?: string;
  description: string;
  image: string;
  breadcrumb: { label: string; to?: SitePath }[];
  compact?: boolean;
  children?: ReactNode;
  meta?: { label: string; value: string }[];
}) {
  return (
    <section className="grain relative isolate flex min-h-[220px] items-end overflow-hidden bg-ink text-white sm:min-h-[260px] lg:min-h-[340px]">
      <HeroBackdrop image={image} />
      <div className="shell pb-6 pt-18 sm:pb-7 sm:pt-20 lg:pb-8 lg:pt-32">
        <Breadcrumbs items={breadcrumb} />
        <div className="fade-up mt-2.5" style={{ "--d": "80ms" } as CSSProperties}>
          <SectionEyebrow light>{label}</SectionEyebrow>
        </div>
        <h1 className="mt-2 max-w-5xl font-display type-page font-bold">
          <SplitWords text={title} accent={accent} baseDelay={200} />
        </h1>
        <div className="mt-3 grid gap-3.5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p
              className="fade-up max-w-2xl text-xs leading-5 text-white/75 sm:text-sm sm:leading-6"
              style={{ "--d": "650ms" } as CSSProperties}
            >
              {description}
            </p>
            {children && (
              <div
                className="fade-up mt-3 flex flex-wrap gap-2"
                style={{ "--d": "800ms" } as CSSProperties}
              >
                {children}
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-end gap-2 lg:justify-end">
            {meta?.map((item, index) => (
              <div
                key={item.label}
                className="glass fade-up min-w-28 rounded-xl px-3.5 py-2"
                style={{ "--d": `${900 + index * 100}ms` } as CSSProperties}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                  {item.label}
                </p>
                <p className="mt-0.5 font-display text-sm font-bold sm:text-base">{item.value}</p>
              </div>
            ))}
            {!meta && <ScrollCue className="hidden lg:flex" />}
          </div>
        </div>
      </div>
      <span className="absolute bottom-0 left-0 h-1 w-40 bg-gradient-to-r from-brand-red to-brand-ember" />
    </section>
  );
}

const heroSlides = [
  { image: imageSet.billets, product: products[0]! },
  { image: imageSet.roundBars, product: products[2]! },
  { image: imageSet.blooms, product: products[1]! },
];
const SLIDE_MS = 7000;

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const count = heroSlides.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoplay(false);
  }, []);

  useEffect(() => {
    if (!autoplay) return undefined;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, autoplay, count]);

  const go = (next: number) => setIndex((next + count) % count);
  const active = heroSlides[index] ?? heroSlides[0]!;

  return (
    <section className="grain relative isolate flex min-h-[440px] flex-col overflow-hidden bg-ink text-white sm:min-h-[480px] lg:min-h-[520px]">
      <div className="absolute inset-0 -z-20">
        {heroSlides.map((slide, slideIndex) => (
          <div
            key={slide.image.src}
            aria-hidden={slideIndex !== index}
            className={`absolute inset-0 overflow-hidden transition-opacity duration-[1400ms] ease-out ${
              slideIndex === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image.src}
              alt={slideIndex === index ? slide.image.alt : ""}
              fetchPriority={slideIndex === 0 ? "high" : "low"}
              className={`size-full object-cover ${slideIndex === index ? "ken-burns" : ""}`}
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-80" />
      <div className="orb pointer-events-none absolute -left-40 bottom-0 -z-10 size-[520px] rounded-full bg-brand-purple/40 blur-[140px]" />

      <div className="shell flex flex-1 items-end pb-6 pt-18 sm:pb-7 sm:pt-20 lg:pb-8 lg:pt-32">
        <div className="grid w-full items-end gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <div className="glass fade-up inline-flex items-center gap-2 rounded-full py-1 pl-2 pr-3 text-xs font-medium text-white/85">
              <span className="rounded-full bg-gradient-to-r from-brand-ember to-brand-red px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                Steel
              </span>
              Billets · Blooms · Round bars — {company.city}
            </div>
            <h1 className="mt-3 font-display type-hero font-bold">
              <SplitWords text="Strength that shapes" accent="industries." baseDelay={250} />
            </h1>
            <p
              className="fade-up mt-2 max-w-xl text-xs leading-5 text-white/75 sm:text-sm sm:leading-6"
              style={{ "--d": "800ms" } as CSSProperties}
            >
              Quality-focused steel products, supplied with care, reliability and a commitment to
              industrial excellence.
            </p>
            <div
              className="fade-up mt-3.5 flex flex-wrap gap-2"
              style={{ "--d": "950ms" } as CSSProperties}
            >
              <Button asChild variant="corporate">
                <Link to="/products">
                  Explore products <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="hero">
                <Link to="/contact">
                  Talk to our team <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>

          <div
            className="glass fade-up rounded-2xl p-4 sm:p-4.5"
            style={{ "--d": "1100ms" } as CSSProperties}
          >
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
              <span>Now showing</span>
              <span className="tabular-nums">
                <span className="text-white">0{index + 1}</span> / 0{count}
              </span>
            </div>
            <div key={index} className="fade-up mt-3" aria-live="polite">
              <p className="font-display text-xl font-bold">{active.product.heading}</p>
              <p className="mt-0.5 text-xs text-white/60">{active.product.sizes.join(" · ")}</p>
            </div>
            <div className="mt-3.5 grid grid-cols-3 gap-2">
              {heroSlides.map((slide, slideIndex) => (
                <button
                  key={slide.image.src}
                  type="button"
                  onClick={() => go(slideIndex)}
                  aria-label={`Show ${slide.product.heading}`}
                  aria-current={slideIndex === index ? "true" : undefined}
                  className="group/dot py-1.5 text-left"
                >
                  <span className="block h-[3px] overflow-hidden rounded-full bg-white/20">
                    {slideIndex === index && (
                      <span
                        key={`${index}-${autoplay}`}
                        className={`block h-full rounded-full bg-gradient-to-r from-brand-ember to-brand-red ${
                          autoplay ? "progress-fill" : ""
                        }`}
                        style={{ "--dur": `${SLIDE_MS}ms` } as CSSProperties}
                      />
                    )}
                    {slideIndex < index && <span className="block h-full bg-white/60" />}
                  </span>
                  <span
                    className={`mt-1.5 block truncate text-[11px] font-semibold transition-colors ${
                      slideIndex === index
                        ? "text-white"
                        : "text-white/45 group-hover/dot:text-white/80"
                    }`}
                  >
                    {slide.product.title}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-3">
              <Link
                to="/products/$productSlug"
                params={{ productSlug: active.product.slug }}
                className="link-underline text-xs font-semibold text-white/85 hover:text-white"
              >
                View product
              </Link>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() => go(index - 1)}
                  className="grid size-8 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-ink"
                >
                  <ArrowLeft className="size-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() => go(index + 1)}
                  className="grid size-8 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-ink"
                >
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex items-center justify-between gap-4 py-2.5 sm:py-3">
          <ul className="grid flex-1 gap-x-6 gap-y-1 sm:grid-cols-3">
            {[
              "Quality-focused products",
              "Industrial steel solutions",
              "Reliable business support",
            ].map((label, i) => (
              <li
                key={label}
                className="fade-up flex items-center gap-2 text-xs font-medium text-white/75"
                style={{ "--d": `${1200 + i * 100}ms` } as CSSProperties}
              >
                <CircleCheck className="size-3.5 shrink-0 text-brand-ember" />
                {label}
              </li>
            ))}
          </ul>
          <ScrollCue className="hidden md:flex" />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Bands                                                                     */
/* -------------------------------------------------------------------------- */

export function TickerBand() {
  return (
    <section
      aria-label="Listed product dimensions"
      className="relative overflow-hidden border-y border-white/10 bg-ink py-3 text-white"
    >
      <Marquee
        items={tickerItems}
        speed={42}
        className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70 sm:text-xs"
        separator={
          <svg viewBox="0 0 24 24" className="size-2.5 shrink-0 text-brand-red" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z"
            />
          </svg>
        }
      />
    </section>
  );
}

export function StatsBand({ dark = false }: { dark?: boolean }) {
  return (
    <dl
      className={`grid grid-cols-2 overflow-hidden rounded-2xl border lg:grid-cols-4 ${
        dark ? "border-white/10 bg-white/[0.03]" : "border-border bg-card"
      }`}
    >
      {catalogueStats.map((stat, index) => (
        <div
          key={stat.label}
          {...reveal(index)}
          className={`relative flex flex-col p-3.5 sm:p-5 ${index % 2 === 1 ? "border-l" : ""} ${
            index >= 2 ? "border-t lg:border-t-0" : ""
          } ${index === 2 ? "lg:border-l" : ""} ${dark ? "border-white/10" : "border-border"}`}
        >
          <dt
            className={`order-2 mt-1.5 text-xs font-medium leading-4 sm:text-xs ${
              dark ? "text-white/60" : "text-muted-foreground"
            }`}
          >
            {stat.label}
          </dt>
          <dd
            className={`whitespace-nowrap font-display type-stat font-bold ${
              dark ? "text-metal" : "text-brand-gradient"
            }`}
          >
            <CountUp to={stat.value} suffix={stat.suffix} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* -------------------------------------------------------------------------- */
/*  Products                                                                  */
/* -------------------------------------------------------------------------- */

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <article
      {...reveal(index, undefined, 120)}
      onPointerMove={spotlight}
      className="spotlight group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card p-1.5 transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-brand-indigo/25 hover:shadow-[0_20px_40px_-25px] hover:shadow-ink/40"
    >
      <div className="relative aspect-[16/10] max-h-[180px] overflow-hidden rounded-lg bg-industrial">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-ink/10 opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="glass absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
          {product.category}
        </span>
        <span className="absolute right-3 top-2.5 font-display text-xs font-bold tabular-nums text-white/80">
          0{index + 1}
        </span>
        <span className="absolute bottom-2.5 left-3 flex items-center gap-1.5 text-[11px] font-semibold text-white">
          <Ruler className="size-3" />
          {product.sizes.length > 1 ? `${product.sizes.length} listed sizes` : "Diameter range"}
        </span>
      </div>
      <div className="relative z-[2] flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight">
          <Link
            to="/products/$productSlug"
            params={{ productSlug: product.slug }}
            className="outline-none after:absolute after:inset-0 after:z-[3] after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            {product.heading}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
          {product.description}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1">
          {product.sizes.map((size) => (
            <span
              key={size}
              className="rounded-full border border-border bg-industrial px-2.5 py-0.5 text-[10px] font-semibold tabular-nums text-foreground/80 sm:text-[11px]"
            >
              {size}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-xs sm:text-sm font-semibold text-foreground transition-colors group-hover:text-brand-red">
            Explore {product.title.toLowerCase()}
          </span>
          <span className="grid size-9 place-items-center rounded-full border border-border transition-all duration-500 group-hover:rotate-0 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-brand-ember group-hover:to-brand-red group-hover:text-white -rotate-45">
            <ArrowRight className="size-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard key={product.slug} product={product} index={index} />
      ))}
    </div>
  );
}

export function SizeGrid({ sizes, dense = false }: { sizes: string[]; dense?: boolean }) {
  return (
    <div
      className={`grid gap-3 ${dense ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"}`}
    >
      {sizes.map((size, index) => (
        <div
          key={size}
          {...reveal(index, "scale", 70)}
          onPointerMove={spotlight}
          className="spotlight group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-500 hover:-translate-y-1 hover:border-brand-indigo/30 hover:shadow-[0_24px_50px_-30px] hover:shadow-brand-purple/50"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Size {String(index + 1).padStart(2, "0")}
            </span>
            <span className="grid size-8 place-items-center rounded-full bg-accent text-brand-purple transition-colors duration-500 group-hover:bg-brand-purple group-hover:text-white">
              <Ruler className="size-3.5" />
            </span>
          </div>
          <p className="mt-6 font-display text-2xl font-bold tabular-nums tracking-tight sm:text-[1.65rem]">
            {size}
          </p>
          <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-brand-purple to-brand-red transition-all duration-700 group-hover:w-full" />
        </div>
      ))}
    </div>
  );
}

export function ProductSpecTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="hidden grid-cols-[1.1fr_1fr_2fr_auto] gap-4 border-b border-border bg-industrial px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground md:grid">
        <span>Product</span>
        <span>Category</span>
        <span>Listed dimensions</span>
        <span className="sr-only">Link</span>
      </div>
      {products.map((product, index) => (
        <div
          key={product.slug}
          {...reveal(index)}
          className="group relative grid gap-3 border-b border-border px-4 py-3 transition-colors last:border-b-0 hover:bg-industrial/70 sm:px-6 md:grid-cols-[1.1fr_1fr_2fr_auto] md:items-center md:gap-4"
        >
          <div className="flex items-center gap-3">
            <img
              src={product.image}
              alt=""
              loading="lazy"
              className="size-11 shrink-0 rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="font-display text-base font-bold">{product.heading}</span>
          </div>
          <span className="text-xs text-muted-foreground">{product.category}</span>
          <div className="flex flex-wrap gap-1">
            {product.sizes.map((size) => (
              <span
                key={size}
                className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-brand-purple"
              >
                {size}
              </span>
            ))}
          </div>
          <Link
            to="/products/$productSlug"
            params={{ productSlug: product.slug }}
            aria-label={`View ${product.heading}`}
            className="grid size-9 place-items-center rounded-full border border-border transition-all duration-300 after:absolute after:inset-0 group-hover:border-transparent group-hover:bg-ink group-hover:text-white"
          >
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Gallery                                                                   */
/* -------------------------------------------------------------------------- */

function Lightbox({
  index,
  onClose,
  onChange,
}: {
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const count = galleryImages.length;
  const image = index === null ? null : galleryImages[index];
  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      onChange((index + delta + count) % count);
    },
    [index, count, onChange],
  );

  return (
    <Dialog
      open={image != null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="max-w-6xl gap-0 overflow-hidden rounded-[1.75rem] border-white/10 bg-ink p-2 text-white sm:rounded-[1.75rem] [&>button:last-child]:hidden"
      >
        <DialogTitle className="sr-only">{image?.label ?? "Steel product photograph"}</DialogTitle>
        <DialogDescription className="sr-only">
          Use the arrow buttons or arrow keys to browse photographs.
        </DialogDescription>
        {image && (
          <figure>
            <div className="relative grid max-h-[76vh] min-h-64 place-items-center overflow-hidden rounded-[1.4rem] bg-black">
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                className="max-h-[76vh] w-full object-contain animate-in fade-in zoom-in-95 duration-500"
              />
              <button
                type="button"
                aria-label="Close photograph"
                onClick={onClose}
                className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-white text-ink shadow-lg transition hover:scale-105"
              >
                <X className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() => step(-1)}
                className="glass absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-white transition hover:bg-white hover:text-ink"
              >
                <ArrowLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() => step(1)}
                className="glass absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-white transition hover:bg-white hover:text-ink"
              >
                <ArrowRight className="size-5" />
              </button>
            </div>
            <figcaption className="flex items-center justify-between px-4 py-3.5 text-sm">
              <span className="font-semibold">{image.label}</span>
              <span className="tabular-nums text-white/50">
                {String((index ?? 0) + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        )}
      </DialogContent>
    </Dialog>
  );
}

const GALLERY_MS = 6000;

export function ImageGallery({ masonry = false }: { masonry?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const images = galleryImages;

  useEffect(() => {
    if (masonry || selected !== null) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setTimeout(
      () => setActiveIndex((current) => (current + 1) % images.length),
      GALLERY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [activeIndex, images.length, masonry, selected]);

  if (masonry) {
    return (
      <>
        <div className="grid grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-4">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              {...reveal(index, "scale", 100)}
              aria-label={`Enlarge ${image.label}`}
              onClick={() => setSelected(index)}
              className="group relative overflow-hidden rounded-xl border border-border bg-industrial text-left shadow-sm"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
                <span className="min-w-0 flex-1">
                  <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/55">
                    0{index + 1}
                  </span>
                  <span className="mt-0.5 block truncate font-display text-xs font-bold text-white sm:text-sm">
                    {image.label}
                  </span>
                </span>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <Expand className="size-3" />
                </span>
              </span>
            </button>
          ))}
        </div>
        <Lightbox index={selected} onClose={() => setSelected(null)} onChange={setSelected} />
      </>
    );
  }

  const active = images[activeIndex] ?? images[0]!;

  return (
    <>
      <div className="grid gap-3.5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-stretch">
        <button
          type="button"
          data-reveal="clip"
          aria-label={`Enlarge ${active.label}`}
          onClick={() => setSelected(activeIndex)}
          className="group relative block aspect-[16/10] max-h-[360px] w-full overflow-hidden rounded-xl border border-border bg-ink text-left"
        >
          {images.map((image, index) => (
            <span
              key={image.src}
              className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ${
                index === activeIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={image.src}
                alt={index === activeIndex ? image.alt : ""}
                loading="lazy"
                className={`size-full object-cover ${index === activeIndex ? "ken-burns" : ""}`}
              />
            </span>
          ))}
          <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-80" />
          <span className="glass absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-white">
            {active.label}
          </span>
          <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white text-ink shadow-md transition-transform duration-500 group-hover:scale-105">
            <Expand className="size-3.5" />
          </span>
        </button>

        <div
          data-reveal="right"
          className="grain relative flex flex-col justify-between gap-4 overflow-hidden rounded-xl bg-ink-gradient p-4 text-white sm:p-5"
        >
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative">
            <SectionEyebrow light>Real steel. Real photography.</SectionEyebrow>
            <h3 className="mt-2 font-display text-lg font-bold leading-snug sm:text-xl">
              A closer look at our product range.
            </h3>
            <p className="mt-1 text-xs leading-5 text-white/60">
              Actual steel products photographed at the Elegant Metals &amp; Minerals stockyard.
            </p>
          </div>
          <ul className="relative grid gap-1.5">
            {images.map((image, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={image.src}>
                  <button
                    type="button"
                    aria-label={`Show ${image.label}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`relative flex w-full items-center gap-3 overflow-hidden rounded-lg p-1.5 text-left transition-colors ${
                      isActive ? "bg-white/10" : "hover:bg-white/5"
                    }`}
                  >
                    <img
                      src={image.src}
                      alt=""
                      loading="lazy"
                      className={`size-10 shrink-0 rounded-md object-cover transition ${
                        isActive ? "" : "opacity-55 grayscale"
                      }`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[9px] font-bold tabular-nums text-white/40">
                        0{index + 1}
                      </span>
                      <span
                        className={`block truncate text-xs font-semibold ${isActive ? "text-white" : "text-white/60"}`}
                      >
                        {image.label}
                      </span>
                    </span>
                    {isActive && (
                      <span className="absolute inset-x-2 bottom-0 h-0.5 overflow-hidden rounded-full bg-white/10">
                        <span
                          key={`${activeIndex}-${selected}`}
                          className={`block h-full bg-gradient-to-r from-brand-ember to-brand-red ${
                            selected === null ? "progress-fill" : ""
                          }`}
                          style={{ "--dur": `${GALLERY_MS}ms` } as CSSProperties}
                        />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <Button
            variant="hero"
            size="sm"
            className="relative w-full sm:w-fit"
            onClick={() => setSelected(activeIndex)}
          >
            View full size <Expand />
          </Button>
        </div>
      </div>
      <Lightbox index={selected} onClose={() => setSelected(null)} onChange={setSelected} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Content blocks                                                            */
/* -------------------------------------------------------------------------- */

export function ImageCollage({
  primary,
  secondary,
  badge = company.city,
}: {
  primary: { src: string; alt: string; label?: string };
  secondary?: { src: string; alt: string; label?: string };
  badge?: string;
}) {
  if (secondary) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <figure className="group relative overflow-hidden rounded-xl border border-border bg-industrial shadow-sm">
          <img
            src={primary.src}
            alt={primary.alt}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-70" />
          <span className="glass absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white">
            <MapPin className="size-3 text-brand-red" />
            {primary.label ?? badge}
          </span>
        </figure>
        <figure className="group relative overflow-hidden rounded-xl border border-border bg-industrial shadow-sm">
          <img
            src={secondary.src}
            alt={secondary.alt}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-70" />
          <span className="glass absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white">
            {secondary.label ?? "Steel inventory"}
          </span>
        </figure>
      </div>
    );
  }

  return (
    <figure className="group relative overflow-hidden rounded-xl border border-border bg-industrial shadow-sm">
      <img
        src={primary.src}
        alt={primary.alt}
        loading="lazy"
        className="aspect-[16/10] max-h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-70" />
      <span className="glass absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white">
        <MapPin className="size-3.5 text-brand-red" />
        {badge}
      </span>
    </figure>
  );
}

export function ApplicationsGrid({ dark = false }: { dark?: boolean }) {
  return (
    <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {applicationAreas.map((area, index) => {
        const Icon = areaIcons[area.icon] ?? Building2;
        return (
          <article
            key={area.title}
            {...reveal(index, undefined, 80)}
            onPointerMove={spotlight}
            className={`spotlight group relative overflow-hidden rounded-2xl border p-4 sm:p-5 transition-all duration-500 hover:-translate-y-1 ${
              dark
                ? "spotlight-dark border-white/10 bg-white/[0.03] hover:border-white/25"
                : "border-border bg-card hover:border-brand-indigo/25 hover:shadow-[0_24px_50px_-30px] hover:shadow-ink/40"
            }`}
          >
            <div className="flex items-start justify-between">
              <span
                className={`grid size-11 place-items-center rounded-xl transition-all duration-500 group-hover:scale-105 ${
                  dark
                    ? "bg-white/10 text-white group-hover:bg-gradient-to-br group-hover:from-brand-ember group-hover:to-brand-red"
                    : "bg-accent text-brand-purple group-hover:bg-gradient-to-br group-hover:from-brand-indigo group-hover:to-brand-purple group-hover:text-white"
                }`}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span
                className={`font-display text-2xl font-bold tabular-nums ${
                  dark ? "text-white/15" : "text-foreground/[0.08]"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3
              className={`mt-4 font-display text-base font-bold ${dark ? "text-white" : "text-foreground"}`}
            >
              {area.title}
            </h3>
            <p
              className={`mt-1 text-xs leading-5 ${dark ? "text-white/55" : "text-muted-foreground"}`}
            >
              {area.text}
            </p>
            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-brand-red to-brand-ember transition-all duration-700 group-hover:w-full" />
          </article>
        );
      })}
    </div>
  );
}

const principles = [
  {
    title: "Product variety",
    text: "Multiple steel product categories and dimensional options.",
    icon: Layers3,
  },
  {
    title: "Quality focus",
    text: "Attention to the product requirements discussed with each customer.",
    icon: CircleCheck,
  },
  {
    title: "Industrial supply",
    text: "Product availability intended to serve industrial requirements.",
    icon: Warehouse,
  },
  {
    title: "Customer commitment",
    text: "Professional communication and dependable business relationships.",
    icon: PackageCheck,
  },
];

export function BusinessApproach({ variant = "light" }: { variant?: "light" | "dark" }) {
  const dark = variant === "dark";
  return (
    <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
      {principles.map(({ title, text, icon: Icon }, i) => (
        <article
          key={title}
          {...reveal(i, undefined, 110)}
          onPointerMove={spotlight}
          className={`spotlight group relative flex min-h-[200px] flex-col overflow-hidden rounded-2xl border p-4 sm:p-5 transition-all duration-500 hover:-translate-y-1 ${
            dark
              ? "spotlight-dark border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] hover:border-white/25"
              : "border-border bg-card hover:shadow-[0_24px_50px_-30px] hover:shadow-ink/40"
          }`}
        >
          <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-ember/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="flex items-center justify-between">
            <span
              className={`font-display text-3xl font-bold leading-none tracking-tighter ${
                dark ? "text-outline" : "text-foreground/[0.08]"
              }`}
            >
              0{i + 1}
            </span>
            <span
              className={`grid size-10 place-items-center rounded-full border transition-all duration-500 group-hover:border-transparent group-hover:bg-brand-red group-hover:text-white ${
                dark ? "border-white/15 text-white/80" : "border-border text-brand-purple"
              }`}
            >
              <Icon className="size-4" />
            </span>
          </div>
          <h3
            className={`mt-auto pt-4 font-display text-base font-bold ${dark ? "text-white" : "text-foreground"}`}
          >
            {title}
          </h3>
          <p
            className={`mt-1 text-xs leading-5 ${dark ? "text-white/55" : "text-muted-foreground"}`}
          >
            {text}
          </p>
        </article>
      ))}
    </div>
  );
}

const enquirySteps = [
  { title: "Choose a product", text: "Billets, blooms or round bars from the listed catalogue." },
  { title: "Share the dimensions", text: "Pick a listed size or describe the size you require." },
  { title: "Specify the quantity", text: "Include the quantity and its unit of measurement." },
  { title: "Connect with our team", text: "Send your enquiry by email or call us directly." },
];

export function ProcessSteps({ dark = false }: { dark?: boolean }) {
  return (
    <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      <span
        aria-hidden="true"
        data-reveal="clip"
        className={`absolute left-6 right-6 top-5 hidden h-px lg:block ${
          dark
            ? "bg-gradient-to-r from-white/40 via-brand-ember/70 to-white/10"
            : "bg-gradient-to-r from-brand-purple/50 via-brand-red/50 to-border"
        }`}
      />
      {enquirySteps.map((step, index) => (
        <li key={step.title} {...reveal(index, undefined, 140)} className="group relative">
          <span
            className={`relative grid size-10 place-items-center rounded-full font-display text-sm font-bold transition-all duration-500 group-hover:scale-105 ${
              dark
                ? "bg-ink text-white ring-1 ring-white/20 group-hover:bg-brand-red group-hover:ring-brand-red"
                : "bg-background text-brand-purple ring-1 ring-border group-hover:bg-brand-purple group-hover:text-white group-hover:ring-brand-purple"
            }`}
          >
            0{index + 1}
          </span>
          <h3
            className={`mt-3 font-display text-base font-bold ${dark ? "text-white" : "text-foreground"}`}
          >
            {step.title}
          </h3>
          <p
            className={`mt-1 text-xs leading-5 ${dark ? "text-white/55" : "text-muted-foreground"}`}
          >
            {step.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function CtaSection({
  title = "Looking for reliable steel product supply?",
  description = "Connect with our team to discuss your product requirements and available dimensions.",
  product,
}: {
  title?: string;
  description?: string;
  product?: string;
}) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <div className="orb pointer-events-none absolute -left-24 -top-24 -z-10 size-[360px] rounded-full bg-brand-purple/35 blur-[110px]" />
      <div
        className="orb pointer-events-none absolute -bottom-32 right-0 -z-10 size-[320px] rounded-full bg-brand-red/25 blur-[110px]"
        style={{ animationDelay: "-6s" }}
      />
      <div className="shell grid gap-6 py-8 sm:py-10 md:py-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center lg:gap-8">
        <div>
          <div data-reveal="">
            <SectionEyebrow light>Let&apos;s discuss your requirements</SectionEyebrow>
          </div>
          <h2
            data-reveal=""
            style={{ "--d": "80ms" } as CSSProperties}
            className="mt-2.5 font-display type-cta font-bold"
          >
            <span className="text-metal">{title}</span>
          </h2>
          <p
            data-reveal=""
            style={{ "--d": "160ms" } as CSSProperties}
            className="mt-2 max-w-xl text-xs sm:text-sm leading-5 sm:leading-6 text-white/65"
          >
            {description}
          </p>
          <div
            data-reveal=""
            style={{ "--d": "240ms" } as CSSProperties}
            className="mt-4 flex flex-wrap gap-2.5"
          >
            <Button asChild variant="corporate">
              <Link to="/contact" search={product ? { product } : {}}>
                Send an enquiry <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="hero">
              <a href={company.phoneHref}>
                <Phone /> Call now
              </a>
            </Button>
          </div>
        </div>

        <div data-reveal="right" className="glass rounded-2xl p-2 sm:p-2.5">
          <a
            href={company.phoneHref}
            className="group flex items-center gap-3 rounded-xl bg-white/[0.04] p-3 sm:p-3.5 transition-colors hover:bg-white/10"
          >
            <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-ember to-brand-red">
              <span className="pulse-ring absolute inset-0 rounded-full bg-brand-red/60" />
              <Phone className="relative size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                Call our team
              </span>
              <span className="mt-0.5 block font-display text-lg font-bold tabular-nums sm:text-xl">
                {company.phone}
              </span>
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
          </a>
          <a
            href={`mailto:${company.email}`}
            className="group mt-1.5 flex items-center gap-3 rounded-xl p-3 sm:p-3.5 transition-colors hover:bg-white/10"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10">
              <Mail className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                Email us
              </span>
              <span className="mt-0.5 block truncate text-xs sm:text-sm font-semibold">
                {company.email}
              </span>
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
          </a>
          <a
            href={company.directions}
            target="_blank"
            rel="noreferrer"
            className="group mt-1.5 flex items-center gap-3 rounded-xl p-3 sm:p-3.5 transition-colors hover:bg-white/10"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10">
              <MapPin className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                Visit us
              </span>
              <span className="mt-0.5 block text-xs font-semibold leading-5">
                {company.shortAddress}
              </span>
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function CompanyContactStrip() {
  const cards = [
    {
      label: "Visit us",
      value: company.address,
      href: company.directions,
      icon: MapPin,
      external: true,
      action: "Get directions",
    },
    {
      label: "Email",
      value: company.email,
      href: `mailto:${company.email}`,
      icon: Mail,
      external: false,
      action: "Write to us",
    },
    {
      label: "Phone",
      value: company.phone,
      href: company.phoneHref,
      icon: Phone,
      external: false,
      action: "Call now",
    },
  ];
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {cards.map(({ label, value, href, icon: Icon, external, action }, index) => (
        <a
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          {...reveal(index, undefined, 100)}
          onPointerMove={spotlight}
          className="spotlight group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-[0_20px_40px_-30px] shadow-ink/40 transition-all duration-500 hover:-translate-y-1 hover:border-brand-indigo/25"
        >
          <div className="flex items-center justify-between">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-brand-purple transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-brand-ember group-hover:to-brand-red group-hover:text-white">
              <Icon className="size-4" />
            </span>
            <ArrowUpRight className="size-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-red" />
          </div>
          <span className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            {label}
          </span>
          <span className="mt-1 break-words font-display text-sm font-bold leading-5 sm:text-base">
            {value}
          </span>
          <span className="mt-2 text-xs font-semibold text-brand-red">{action}</span>
        </a>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact form                                                              */
/* -------------------------------------------------------------------------- */

const fieldClass =
  "peer w-full min-w-0 rounded-xl border border-input bg-background px-3.5 pb-1.5 pt-5 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-transparent hover:border-foreground/30 focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/15";
const labelClass =
  "pointer-events-none absolute left-3.5 top-1.5 text-[10px] font-semibold text-muted-foreground transition-all duration-300 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-brand-purple peer-[:placeholder-shown:not(:focus)]:top-[14px] peer-[:placeholder-shown:not(:focus)]:text-xs peer-[:placeholder-shown:not(:focus)]:font-medium";

function Field({
  id,
  label,
  required,
  className = "",
  ...props
}: {
  id: string;
  label: string;
  required?: boolean;
  className?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "id" | "className" | "required">) {
  return (
    <div className={`relative ${className}`}>
      <input
        id={id}
        required={required}
        placeholder=" "
        className={`${fieldClass} h-12`}
        {...props}
      />
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className="text-brand-red"> *</span>}
      </label>
    </div>
  );
}

export function ContactForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState(
    enquiryProducts.includes(defaultProduct) ? defaultProduct : "",
  );
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [prepared, setPrepared] = useState(false);

  const selectedProduct = products.find((item) => item.title === product);

  function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = `Steel product enquiry from ${name.trim()}`;
    const body = [
      `Full name: ${name.trim()}`,
      `Company name: ${companyName.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      `Product interested in: ${product}`,
      `Required product size: ${size.trim()}`,
      `Quantity requirement: ${quantity.trim()}`,
      "",
      "Message:",
      message.trim(),
    ].join("\n");
    setPrepared(true);
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={submitEnquiry} className="grid gap-4 sm:grid-cols-2">
      <Field
        id="enquiry-name"
        name="name"
        label="Full name"
        autoComplete="name"
        required
        maxLength={100}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Field
        id="enquiry-company"
        name="companyName"
        label="Company name"
        autoComplete="organization"
        required
        maxLength={120}
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
      />
      <Field
        id="enquiry-email"
        name="email"
        type="email"
        label="Email address"
        autoComplete="email"
        required
        maxLength={254}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Field
        id="enquiry-phone"
        name="phone"
        type="tel"
        label="Phone number"
        autoComplete="tel"
        maxLength={30}
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <fieldset className="sm:col-span-2">
        <legend className="mb-3 text-[11px] font-semibold text-muted-foreground">
          Product interested in <span className="text-brand-red">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
          {enquiryProducts.map((option) => {
            const match = products.find((item) => item.title === option);
            const checked = product === option;
            return (
              <label
                key={option}
                className={`group relative flex cursor-pointer items-center gap-3 rounded-2xl border p-2 pr-3 transition-all duration-300 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-indigo/20 ${
                  checked
                    ? "border-brand-purple bg-accent shadow-[0_12px_30px_-18px] shadow-brand-purple/60"
                    : "border-input bg-background hover:border-foreground/30"
                }`}
              >
                <input
                  type="radio"
                  name="product"
                  value={option}
                  required
                  checked={checked}
                  onChange={() => setProduct(option)}
                  className="sr-only"
                />
                {match ? (
                  <img
                    src={match.image}
                    alt=""
                    loading="lazy"
                    className="size-10 shrink-0 rounded-xl object-cover"
                  />
                ) : (
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-industrial text-muted-foreground">
                    <Boxes className="size-4" />
                  </span>
                )}
                <span className="min-w-0 flex-1 truncate text-sm font-semibold">{option}</span>
                <span
                  className={`grid size-5 shrink-0 place-items-center rounded-full border transition-all ${
                    checked ? "border-brand-purple bg-brand-purple text-white" : "border-input"
                  }`}
                >
                  {checked && <Check className="size-3" />}
                </span>
              </label>
            );
          })}
        </div>
        {selectedProduct && (
          <p className="mt-3 text-xs text-muted-foreground animate-in fade-in">
            Listed sizes for {selectedProduct.title.toLowerCase()}:{" "}
            <span className="font-semibold text-foreground">
              {selectedProduct.sizes.join(" · ")}
            </span>
          </p>
        )}
      </fieldset>

      <Field
        id="enquiry-size"
        name="size"
        label="Required product size"
        required
        maxLength={100}
        value={size}
        onChange={(e) => setSize(e.target.value)}
      />
      <Field
        id="enquiry-quantity"
        name="quantity"
        label="Quantity (with unit)"
        required
        maxLength={100}
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <div className="relative sm:col-span-2">
        <textarea
          id="enquiry-message"
          name="message"
          rows={3}
          required
          maxLength={2000}
          placeholder=" "
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${fieldClass} resize-y pt-6`}
        />
        <label htmlFor="enquiry-message" className={labelClass}>
          Tell us about your requirements<span className="text-brand-red"> *</span>
        </label>
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-muted-foreground" aria-live="polite">
          {prepared ? (
            <span className="font-semibold text-brand-purple">
              Your email app should now open with the enquiry ready to send.
            </span>
          ) : (
            "Your enquiry is composed in your email app — nothing is stored on this website."
          )}
        </p>
        <Button type="submit" variant="corporate" size="lg" className="w-full sm:w-auto">
          Prepare email enquiry <Send />
        </Button>
      </div>
    </form>
  );
}
