import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Drives every `[data-reveal]` element on the site. Content is server-rendered visible; once
 * mounted, elements already on screen are marked in view and the rest are hidden until they
 * scroll in. Uses a data attribute (not a class) so React re-renders never strip it.
 */
export function MotionRoot() {
  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-inview", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    const scan = (initial: boolean) => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-inview])").forEach((el) => {
        if (initial) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.setAttribute("data-inview", "");
            return;
          }
        }
        observer.observe(el);
      });
    };

    scan(true);
    root.classList.add("motion-ready");

    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => scan(false));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, []);

  return null;
}

/** Stagger helper: `{...reveal(index)}` spreads data-reveal plus a delay. */
export function reveal(index = 0, kind?: "left" | "right" | "scale" | "clip", step = 90) {
  return {
    "data-reveal": kind ?? "",
    style: { "--d": `${index * step}ms` } as CSSProperties,
  };
}

/** Pointer-follow highlight for `.spotlight` cards. */
export function spotlight(event: PointerEvent<HTMLElement>) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  target.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

/** Headline whose words rise into place on load. */
export function SplitWords({
  text,
  className,
  baseDelay = 150,
  accent,
  accentClassName = "text-ember-gradient",
}: {
  text: string;
  className?: string;
  baseDelay?: number;
  accent?: string | undefined;
  accentClassName?: string;
}) {
  const words = text.split(" ");
  const accentWords = accent ? accent.split(" ") : [];
  const all = [...words, ...accentWords];
  return (
    <span className={className}>
      <span className="sr-only">{all.join(" ")}</span>
      <span aria-hidden="true">
        {all.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span
              className="split-word"
              style={{ "--i": index, "--base": `${baseDelay}ms` } as CSSProperties}
            >
              <span className={index >= words.length ? accentClassName : undefined}>{word}</span>
            </span>
            {index < all.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Number that counts up when it scrolls into view. */
export function CountUp({
  to,
  suffix = "",
  duration = 1800,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return undefined;
    setValue(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 4);
          setValue(Math.round(to * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

/** Infinite horizontal ticker. Items are duplicated once for a seamless loop. */
export function Marquee({
  items,
  speed = 38,
  className = "",
  separator,
}: {
  items: string[];
  speed?: number;
  className?: string;
  separator?: React.ReactNode;
}) {
  const loop = [...items, ...items];
  return (
    <div
      className={`marquee relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
    >
      <ul
        className="marquee-track flex w-max shrink-0 items-center"
        style={{ "--speed": `${speed}s` } as CSSProperties}
      >
        {loop.map((item, index) => (
          <li
            key={`${item}-${index}`}
            aria-hidden={index >= items.length}
            className="flex shrink-0 items-center"
          >
            <span className="px-6 sm:px-9">{item}</span>
            {separator}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Scroll position helpers shared by the header and floating actions. */
export function useScrollState(threshold = 20) {
  const [state, setState] = useState({ scrolled: false, progress: 0 });
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const doc = document.documentElement;
      const body = document.body;
      const y = window.scrollY || window.pageYOffset || doc?.scrollTop || body?.scrollTop || 0;
      const max = (doc?.scrollHeight || body?.scrollHeight || 0) - window.innerHeight;
      setState({ scrolled: y > threshold, progress: max > 0 ? Math.min(1, y / max) : 0 });
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("scroll", onScroll);
    };
  }, [threshold]);
  return state;
}
