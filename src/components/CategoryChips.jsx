// src/components/CategoryChipsPro.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { BRAND } from "./brand";

// ---- Sample defaults with images (swap with your CDN/assets) ----
const DEFAULTS = [
  { label: "Dresses",       to: "/?c=Dresses",  img: "/chips/dresses.jpg" },
  { label: "Jewelry",       to: "/?c=Jewelry",  img: "/chips/jewelry.jpg" },
  { label: "Festival Sets", to: "/?c=Sets",     img: "/chips/sets.jpg" },
  { label: "Premium",       to: "/?tag=premium",img: "/chips/premium.jpg" },
  { label: "Daily Wear",    to: "/?tag=daily",  img: "/chips/daily.jpg" },
  { label: "Mukut",         to: "/?q=mukut",    img: "/chips/mukut.jpg" },
];

const cx = (...c) => c.filter(Boolean).join(" ");

export default function CategoryChipsPro({
  items,
  title = "Browse by category",
  showTitle = false,
  aria = "Quick categories",
}) {
  const catsRaw = items?.length ? items : DEFAULTS;

  // Dedup (label+to) to avoid repeats
  const cats = useMemo(() => {
    const seen = new Set();
    return catsRaw.filter((x) => {
      const k = `${x.label}|${x.to}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }, [catsRaw]);

  const loc = useLocation();
  const scrollerRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // observe scroll edges
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const on = () => {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      setAtStart(scrollLeft <= 4);
      setAtEnd(scrollLeft + clientWidth >= scrollWidth - 4);
    };
    on();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const scrollBy = (dx) => {
    scrollerRef.current?.scrollBy({ left: dx, behavior: "smooth" });
  };

  // keyboard: left/right scroll
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") scrollBy(240);
      if (e.key === "ArrowLeft") scrollBy(-240);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, []);

  // active detection (basic): if current search/path startsWith the chip link
  const isActive = (to) => {
    const full = loc.pathname + loc.search;
    return full.startsWith(to);
  };

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {showTitle && (
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-semibold" style={{ color: BRAND.text }}>
            {title}
          </h2>
          <div
            className="h-[2px] w-24 rounded"
            aria-hidden
            style={{
              background: `linear-gradient(90deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
            }}
          />
        </div>
      )}

      {/* Scroll buttons */}
      <button
        aria-label="Scroll categories left"
        className={cx(
          "absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 grid place-items-center rounded-full transition",
          atStart ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
        onClick={() => scrollBy(-280)}
        style={{
          background: "rgba(255,255,255,.9)",
          border: `1px solid ${BRAND.border}`,
          boxShadow: "0 6px 16px rgba(0,0,0,.08)",
          backdropFilter: "saturate(1.1) blur(6px)",
        }}
      >
        <ChevronLeft size={16} />
      </button>

      <button
        aria-label="Scroll categories right"
        className={cx(
          "absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 grid place-items-center rounded-full transition",
          atEnd ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
        onClick={() => scrollBy(280)}
        style={{
          background: "rgba(255,255,255,.9)",
          border: `1px solid ${BRAND.border}`,
          boxShadow: "0 6px 16px rgba(0,0,0,.08)",
          backdropFilter: "saturate(1.1) blur(6px)",
        }}
      >
        <ChevronRight size={16} />
      </button>

      {/* Scroller */}
      <div
        ref={scrollerRef}
        tabIndex={0}
        aria-label={aria}
        className="relative flex items-center gap-2 overflow-x-auto py-3 no-scrollbar scroll-smooth"
      >
        {cats.map((it) => {
          const active = isActive(it.to);
          return (
            <Link key={it.to} to={it.to} className="shrink-0 group outline-none">
              <div
                className="inline-flex items-center gap-2 h-11 pr-3 pl-2 rounded-full transition-all"
                style={{
                  border: `1px solid ${active ? BRAND.peacockFrom : BRAND.border}`,
                  background: active
                    ? `linear-gradient(135deg, ${BRAND.peacockFrom}1A, ${BRAND.peacockTo}1A)`
                    : "linear-gradient(180deg,#fdfdfd,#ffffff)",
                  boxShadow: active
                    ? "0 10px 24px rgba(0,0,0,.08), inset 0 1px 0 rgba(255,255,255,.6)"
                    : "inset 0 1px 0 rgba(255,255,255,.6), 0 1px 2px rgba(0,0,0,.04)",
                }}
              >
                {/* Thumb */}
                <span className="relative inline-grid place-items-center w-8 h-8 rounded-full overflow-hidden">
                  {/* gradient ring */}
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `conic-gradient(from 20deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo}, ${BRAND.peacockFrom})`,
                      filter: "blur(8px)",
                      opacity: 0.18,
                    }}
                  />
                  {/* image */}
                  <img
                    src={it.img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full transition-transform duration-300"
                    style={{ transform: "scale(1.03)" }}
                    onError={(e) => {
                      // fallback solid color if img missing
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* fallback dot if no image */}
                  {!it.img && (
                    <span
                      aria-hidden
                      className="w-3 h-3 rounded-full"
                      style={{ background: BRAND.peacockFrom }}
                    />
                  )}
                </span>

                {/* Label */}
                <span
                  className="relative text-xs sm:text-sm font-medium"
                  style={{ color: active ? BRAND.text : BRAND.text }}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -inset-2 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100"
                    style={{
                      backgroundImage: `radial-gradient(20px 14px at 50% 50%, ${BRAND.peacockFrom}22, transparent)`,
                    }}
                  />
                  {it.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Bottom hairline for luxe finish */}
      <div className="h-[2px] w-full" aria-hidden
        style={{ background: `linear-gradient(90deg, transparent, ${BRAND.peacockFrom}, ${BRAND.peacockTo}, transparent)` }}
      />
    </section>
  );
}
