import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { company, imageSet, products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { useScrollState } from "@/components/motion";

const pageLinks = [
  { label: "Home", to: "/" as const },
  { label: "About", to: "/about" as const },
  { label: "Infrastructure", to: "/infrastructure" as const },
  { label: "Quality", to: "/quality" as const },
  { label: "Contact", to: "/contact" as const },
];

function isActivePath(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
}

export function BrandMark({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className="flex items-center gap-3">
      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1 shadow-[0_6px_20px_-8px] shadow-black/40 ring-1 ring-black/5 sm:size-12">
        <img
          src={imageSet.mark}
          alt=""
          width={48}
          height={48}
          className="size-full object-contain"
        />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-[15px] font-extrabold tracking-[0.16em] transition-colors duration-500 sm:text-base ${
            tone === "dark" ? "text-brand-red" : "text-white"
          }`}
        >
          ELEGANT
        </span>
        <span
          className={`mt-1 block text-[9px] font-semibold uppercase tracking-[0.26em] transition-colors duration-500 sm:text-[10px] ${
            tone === "dark" ? "text-foreground/60" : "text-white/65"
          }`}
        >
          Metals &amp; Minerals
        </span>
      </span>
    </span>
  );
}

function ProductsMegaMenu({ solid, active }: { solid: boolean; active: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <Link
        to="/products"
        aria-haspopup="true"
        aria-expanded={open}
        className={navItemClass(solid, active)}
      >
        Products
        <ChevronDown
          className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </Link>

      <div
        className={`absolute left-1/2 top-full w-[min(920px,92vw)] -translate-x-1/2 pt-5 transition-all duration-300 ease-out ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="grid grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,0.95fr)] gap-3 rounded-[1.75rem] border border-black/5 bg-white p-3 text-foreground shadow-[0_40px_80px_-30px] shadow-ink/50">
          {products.map((product, index) => (
            <Link
              key={product.slug}
              to="/products/$productSlug"
              params={{ productSlug: product.slug }}
              className="group/item rounded-2xl p-2 transition-colors hover:bg-industrial"
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-industrial">
                <img
                  src={product.image}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover/item:scale-110"
                />
                <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold tabular-nums text-ink backdrop-blur">
                  0{index + 1}
                </span>
              </span>
              <span className="mt-3 flex items-center justify-between gap-2 px-1">
                <span className="font-display text-[15px] font-bold">{product.heading}</span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-all duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-brand-red" />
              </span>
              <span className="mt-1 block px-1 text-xs leading-5 text-muted-foreground">
                {product.sizes.join(" · ")}
              </span>
            </Link>
          ))}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-ink-gradient p-5 text-white">
            <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/55">
                Catalogue
              </p>
              <p className="mt-2 font-display text-lg font-bold leading-snug">
                Need a specific dimension?
              </p>
              <p className="mt-2 text-xs leading-5 text-white/65">
                Share your size and quantity — our team will get back to you.
              </p>
            </div>
            <div className="relative mt-5 grid gap-2">
              <Button asChild variant="corporate" size="sm">
                <Link to="/contact">
                  Enquire now <ArrowUpRight />
                </Link>
              </Button>
              <Link
                to="/products"
                className="link-underline w-fit text-xs font-semibold text-white/80 hover:text-white"
              >
                View all products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function navItemClass(solid: boolean, active: boolean) {
  const base =
    "relative flex items-center gap-1 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-[13.5px] font-semibold transition-all duration-200";
  if (active) {
    return `${base} ${
      solid
        ? "text-brand-red bg-brand-red/[0.08] font-bold"
        : "text-white bg-white/20 font-bold backdrop-blur-sm"
    }`;
  }
  return `${base} ${
    solid
      ? "text-foreground/75 hover:bg-ink/[0.04] hover:text-foreground"
      : "text-white/80 hover:bg-white/10 hover:text-white"
  }`;
}

export function SiteHeader() {
  const { pathname } = useLocation();
  const { scrolled, progress } = useScrollState(24);
  const [menuOpen, setMenuOpen] = useState(false);
  const solid = scrolled && !menuOpen;

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only left-4 top-4 z-[70] rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg focus:not-sr-only focus:fixed"
      >
        Skip to content
      </a>
      <header
        style={{ position: "fixed", top: 0, left: 0, right: 0 }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-out ${
          solid
            ? "border-b border-slate-200/90 bg-white/95 text-foreground shadow-sm backdrop-blur-md"
            : "border-b border-white/10 bg-ink/85 text-white backdrop-blur-md lg:border-transparent lg:bg-gradient-to-b lg:from-ink/75 lg:via-ink/40 lg:to-transparent"
        }`}
      >
        {/* Corporate info bar — collapses once the page scrolls */}
        <div
          className={`hidden overflow-hidden transition-all duration-500 ease-out lg:block ${
            solid || menuOpen ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
          }`}
        >
          <div className="border-b border-white/10">
            <div className="shell flex h-9 items-center justify-between gap-6 text-[11.5px] font-medium text-white/60">
              <div className="flex items-center gap-6">
                <a
                  href={company.directions}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-white"
                >
                  <MapPin className="size-3.5 text-brand-ember" />
                  {company.shortAddress}
                </a>
                <span aria-hidden="true" className="h-3 w-px bg-white/15" />
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="size-3.5 text-brand-ember" />
                  {company.email}
                </a>
              </div>
              <p className="flex items-center gap-2.5 uppercase tracking-[0.18em]">
                <span className="relative flex size-1.5">
                  <span className="absolute inset-0 rounded-full bg-brand-ember" />
                  <span className="pulse-ring absolute inset-0 rounded-full bg-brand-ember/60" />
                </span>
                Billets · Blooms · Round bars
              </p>
            </div>
          </div>
        </div>
        <div
          className={`shell flex items-center justify-between gap-4 transition-[height] duration-500 ${
            solid ? "h-[58px] sm:h-[62px]" : "h-[64px] sm:h-[68px] lg:h-[72px]"
          }`}
        >
          <Link
            to="/"
            aria-label={`${company.name} — Home`}
            className="relative z-10 shrink-0 rounded-xl"
          >
            <BrandMark tone={solid ? "dark" : "light"} />
          </Link>

          <nav
            aria-label="Main navigation"
            className={`hidden items-center gap-0.5 rounded-full p-1 transition-all duration-500 lg:flex ${
              solid ? "bg-ink/[0.04] ring-1 ring-ink/5" : "glass"
            }`}
          >
            {pageLinks.slice(0, 2).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={navItemClass(solid, isActivePath(pathname, item.to))}
              >
                {item.label}
              </Link>
            ))}
            <ProductsMegaMenu solid={solid} active={isActivePath(pathname, "/products")} />
            {pageLinks.slice(2).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={navItemClass(solid, isActivePath(pathname, item.to))}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="relative z-10 flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href={company.phoneHref}
              className={`hidden items-center gap-2 text-[13px] font-semibold transition-colors xl:flex ${
                solid ? "text-foreground/80 hover:text-brand-red" : "text-white/85 hover:text-white"
              }`}
            >
              <span
                className={`grid size-8 place-items-center rounded-full ${solid ? "bg-brand-red/10 text-brand-red" : "bg-white/15 text-white"}`}
              >
                <Phone className="size-3.5" />
              </span>
              <span className="tabular-nums">{company.phone}</span>
            </a>
            <Button
              asChild
              variant="corporate"
              size="sm"
              className="hidden h-9 px-4 text-xs font-semibold sm:inline-flex"
            >
              <Link to="/contact">
                Enquire now <ArrowUpRight />
              </Link>
            </Button>
            <a
              href={company.phoneHref}
              aria-label={`Call ${company.phone}`}
              className="grid size-9.5 place-items-center rounded-lg bg-brand-red text-white shadow-xs sm:hidden"
            >
              <Phone className="size-4" />
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className={`relative grid size-9.5 place-items-center rounded-lg transition-colors lg:hidden ${
                solid
                  ? "border border-slate-200 bg-slate-100 text-foreground hover:bg-slate-200"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              <span className="relative block h-3 w-[18px]">
                <span
                  className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ${
                    menuOpen ? "top-[5px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-0.5 rounded-full bg-current transition-all duration-300 ${
                    menuOpen ? "top-[5px] w-full -rotate-45" : "top-[10px] w-2/3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-red transition-opacity duration-300 ${
            scrolled && !menuOpen ? "opacity-100" : "opacity-0"
          }`}
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {menuOpen && <MobileMenu pathname={pathname} onNavigate={() => setMenuOpen(false)} />}
    </>
  );
}

function MobileMenu({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  const items = [
    pageLinks[0]!,
    pageLinks[1]!,
    { label: "Products", to: "/products" as const },
    ...pageLinks.slice(2),
  ];
  return (
    <div
      id="mobile-menu"
      className="grain fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink-gradient pb-8 pt-24 text-white animate-in fade-in duration-300 lg:hidden"
    >
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
      <nav aria-label="Mobile navigation" className="shell relative flex-1">
        <ul className="border-t border-white/10">
          {items.map((item, index) => {
            const active = isActivePath(pathname, item.to);
            return (
              <li
                key={item.to}
                className="menu-item-in border-b border-white/10"
                style={{ "--i": index } as CSSProperties}
              >
                <Link
                  to={item.to}
                  onClick={onNavigate}
                  className="group flex items-center justify-between py-4"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="w-6 text-xs font-semibold tabular-nums text-white/35">
                      0{index + 1}
                    </span>
                    <span
                      className={`font-display text-2xl font-bold leading-none tracking-tight sm:text-3xl ${
                        active ? "text-ember-gradient" : "text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="menu-item-in mt-7" style={{ "--i": items.length } as CSSProperties}>
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/45">
            Steel products
          </p>
          <div className="no-scrollbar -mx-[clamp(1.125rem,4.5vw,3.75rem)] mt-3 flex snap-x gap-3 overflow-x-auto px-[clamp(1.125rem,4.5vw,3.75rem)]">
            {products.map((product) => (
              <Link
                key={product.slug}
                to="/products/$productSlug"
                params={{ productSlug: product.slug }}
                onClick={onNavigate}
                className="glass w-52 shrink-0 snap-start overflow-hidden rounded-2xl"
              >
                <img
                  src={product.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <span className="block p-3">
                  <span className="block font-display text-sm font-bold">{product.heading}</span>
                  <span className="mt-0.5 block truncate text-[11px] text-white/55">
                    {product.sizes.join(" · ")}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div
        className="shell menu-item-in relative mt-8 grid gap-3"
        style={{ "--i": items.length + 1 } as CSSProperties}
      >
        <div className="grid grid-cols-2 gap-3">
          <Button asChild variant="corporate" className="h-12">
            <Link to="/contact" onClick={onNavigate}>
              Enquire now <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild variant="hero" className="h-12">
            <a href={company.phoneHref}>
              <Phone /> Call us
            </a>
          </Button>
        </div>
        <a
          href={`mailto:${company.email}`}
          className="flex items-center justify-center gap-2 pt-2 text-xs text-white/60"
        >
          <Mail className="size-3.5" />
          {company.email}
        </a>
      </div>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -left-40 top-0 -z-10 size-[520px] rounded-full bg-brand-purple/30 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 -z-10 size-[420px] rounded-full bg-brand-red/15 blur-[140px]" />

      <div className="shell grid gap-8 pb-6 pt-10 sm:pt-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1.2fr] lg:gap-8">
        <div className="max-w-sm" data-reveal="">
          <Link to="/" aria-label={`${company.name} — Home`} className="inline-flex rounded-xl">
            <BrandMark />
          </Link>
          <p className="mt-3 text-sm leading-6 text-white/60">
            Billets, blooms and round bars in a range of dimensions — supplied from Visakhapatnam
            for diverse industrial requirements.
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {products.map((product) => (
              <span
                key={product.slug}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/70"
              >
                {product.title}
              </span>
            ))}
          </div>
        </div>

        <FooterColumn title="Company" index={1}>
          {pageLinks.map((item) => (
            <FooterLink key={item.to} to={item.to}>
              {item.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Products" index={2}>
          {products.map((product) => (
            <Link
              key={product.slug}
              to="/products/$productSlug"
              params={{ productSlug: product.slug }}
              className="link-underline w-fit text-sm text-white/60 transition-colors hover:text-white"
            >
              {product.heading}
            </Link>
          ))}
          <FooterLink to="/products">All products</FooterLink>
        </FooterColumn>

        <FooterColumn title="Reach us" index={3}>
          <a
            href={company.directions}
            target="_blank"
            rel="noreferrer"
            className="group flex gap-3 text-sm leading-6 text-white/60 transition-colors hover:text-white"
          >
            <MapPin className="mt-1 size-4 shrink-0 text-brand-red" />
            <span>{company.address}</span>
          </a>
          <a
            href={`mailto:${company.email}`}
            className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white"
          >
            <Mail className="size-4 shrink-0 text-brand-red" />
            <span className="break-all">{company.email}</span>
          </a>
          <a
            href={company.phoneHref}
            className="flex items-center gap-3 font-display text-lg font-bold text-white transition-colors hover:text-brand-ember"
          >
            <Phone className="size-4 shrink-0 text-brand-red" />
            <span className="tabular-nums">{company.phone}</span>
          </a>
        </FooterColumn>
      </div>

      <div className="shell" aria-hidden="true">
        <p
          data-reveal="clip"
          className="select-none text-center font-display text-[clamp(2.25rem,7vw,5rem)] font-extrabold leading-[0.8] tracking-[-0.04em] text-outline"
        >
          ELEGANT
        </p>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-3 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p>{company.city}, India</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  index,
  children,
}: {
  title: string;
  index: number;
  children: ReactNode;
}) {
  return (
    <div data-reveal="" style={{ "--d": `${index * 90}ms` } as CSSProperties}>
      <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.24em] text-white/40">
        {title}
      </p>
      <div className="grid gap-3">{children}</div>
    </div>
  );
}

function FooterLink({
  to,
  children,
}: {
  to: "/" | "/about" | "/products" | "/infrastructure" | "/quality" | "/contact";
  children: ReactNode;
}) {
  return (
    <Link
      to={to}
      className="link-underline w-fit text-sm text-white/60 transition-colors hover:text-white"
    >
      {children}
    </Link>
  );
}

function FloatingActions() {
  const { progress } = useScrollState();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const body = document.body;
      const y = window.scrollY || window.pageYOffset || doc?.scrollTop || body?.scrollTop || 0;
      setVisible(y > 500);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll);
    };
  }, []);

  const circumference = 2 * Math.PI * 21;

  return (
    <div
      style={{ position: "fixed" }}
      className={`fixed bottom-5 right-4 z-40 flex items-center transition-all duration-300 sm:bottom-6 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="group relative grid size-11 place-items-center rounded-full bg-ink text-white shadow-[0_10px_25px_-5px] shadow-ink/50 transition-transform hover:-translate-y-0.5 active:scale-95 sm:size-12"
      >
        <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="21" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
          <circle
            cx="24"
            cy="24"
            r="21"
            fill="none"
            stroke="url(#progress-gradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
          />
          <defs>
            <linearGradient id="progress-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>
        </svg>
        <ArrowUp className="relative size-4 transition-transform group-hover:-translate-y-0.5" />
      </button>
    </div>
  );
}

/** Shared page frame: fixed header, main landmark, footer and floating actions. */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="relative">
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <FloatingActions />
    </div>
  );
}
