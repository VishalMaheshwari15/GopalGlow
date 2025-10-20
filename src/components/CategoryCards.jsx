// src/components/CategoryCardsUltra.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "./SectionTitle";
import { BRAND } from "./brand";
import { Crown, Gift, Sparkles, Diamond } from "lucide-react";

/* -------- Defaults (swap images with your CDN) -------- */
const DEFAULTS = [
  { title: "Premium Gold",  to: "/?tag=premium", icon: Crown,   img: "/cats/premium.jpg",  count: "240+", badge: "Editor’s Pick", tags:["Zari","Stones"] },
  { title: "New Arrivals",  to: "/?c=New",       icon: Sparkles, img: "/cats/new.jpg",      count: "48"  , tags:["Fresh"] },
  { title: "Festival Sets", to: "/?c=Sets",      icon: Gift,     img: "/cats/sets.jpg",     badge: "Hot" },
  { title: "Jewelry",       to: "/?c=Jewelry",   icon: Diamond,  img: "/cats/jewelry.jpg"             },
];

const isVideo = (u="") => /\.(mp4|webm|ogg)(\?.*)?$/i.test(u);
const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const aura = (alpha="22") =>
  `radial-gradient(240px 160px at 70% 20%, ${BRAND.peacockFrom}${alpha}, transparent 60%)`;

/* ----------------------- Main ----------------------- */
export default function CategoryCardsUltra({ items, title="Explore categories", sub="Pick a vibe for Kanha ji", featuredIndex=0 }) {
  const list = items?.length ? items : DEFAULTS;

  // promote one as featured
  const data = useMemo(() => {
    const arr = [...list];
    if (featuredIndex > 0 && featuredIndex < arr.length) {
      const [it] = arr.splice(featuredIndex, 1);
      arr.unshift(it);
    }
    return arr.slice(0, 8);
  }, [list, featuredIndex]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
      <SectionTitle title={title} sub={sub} />
      {/* Asymmetric magazine grid */}
      <div className="grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-12 gap-3 sm:gap-4">
        {data.map((item, i) => (
          <CardUltra
            key={item.to}
            data={item}
            // span rules: first item is XL on ≥lg, L on ≥sm
            spanClass={
              i === 0
                ? "col-span-2 sm:col-span-6 lg:col-span-7"
                : "col-span-1 sm:col-span-3 lg:col-span-5"
            }
            featured={i === 0}
          />
        ))}
      </div>
    </section>
  );
}

/* ----------------------- Card ----------------------- */
function CardUltra({ data, spanClass, featured }) {
  const Icon = data.icon || Crown;
  const red = prefersReduced();
  const mediaRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const vid = isVideo(data.video || data.img); // allow `video` field; fallback to img URL check

  // hover parallax for media
  useEffect(() => {
    if (red) return;
    const el = mediaRef.current;
    if (!el) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `scale(${featured ? 1.07 : 1.05}) translate(${px * 8}px, ${py * 6}px)`;
    };
    const onLeave = () => {
      el.style.transform = `scale(${featured ? 1.03 : 1.02}) translate(0,0)`;
    };
    const card = el.closest("[data-card]");
    if (!card) return;
    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, [red, featured]);

  return (
    <Link
      to={data.to}
      data-card
      className={`group relative rounded-2xl overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${spanClass}`}
      style={{ border: `1px solid ${BRAND.border}`, background: "linear-gradient(180deg,#fafafa,#ffffff)" }}
      aria-label={`${data.title} category`}
    >
      {/* conic gradient hairline */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-2xl"
        style={{
          background: `linear-gradient(90deg, transparent, ${BRAND.peacockFrom}, ${BRAND.peacockTo}, transparent)`,
          WebkitMask: "linear-gradient(#000,#000) content-box,linear-gradient(#000,#000)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: 1,
          opacity: 0.85,
        }}
      />

      {/* media slot */}
      <div className={`relative ${featured ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
        {/* Media: video > image */}
        {vid ? (
          <video
            ref={mediaRef}
            className="w-full h-full object-cover transition-transform duration-500"
            src={data.video || data.img}
            poster={data.poster || data.img}
            muted={muted}
            autoPlay
            loop
            playsInline
            aria-hidden
            style={{ transform: `scale(${featured ? 1.03 : 1.02})` }}
          />
        ) : (
          <img
            ref={mediaRef}
            src={data.img}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500"
            style={{ transform: `scale(${featured ? 1.03 : 1.02})` }}
            onError={(e) => e.currentTarget.remove()}
          />
        )}

        {/* vignettes */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,.18), rgba(0,0,0,0) 35%), linear-gradient(0deg, rgba(0,0,0,.2), rgba(0,0,0,0) 45%)",
          }}
        />

        {/* aura corner */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ backgroundImage: aura("22") }}
        />

        {/* badge */}
        {data.badge && (
          <span
            className="absolute right-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{
              color: "#0b1220",
              background: `linear-gradient(135deg, ${BRAND.goldFrom}, ${BRAND.goldTo})`,
              boxShadow: "0 6px 18px rgba(0,0,0,.18)",
            }}
          >
            {data.badge}
          </span>
        )}

        {/* mute pill for videos */}
        {vid && (
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); setMuted((m) => !m); }}
            className="absolute right-2 bottom-2 z-[1] w-9 h-9 grid place-items-center rounded-full"
            style={{
              background: "rgba(255,255,255,.8)",
              border: `1px solid ${BRAND.border}`,
              backdropFilter: "saturate(1.1) blur(6px)",
            }}
            aria-label={muted ? "Unmute preview" : "Mute preview"}
            title={muted ? "Unmute" : "Mute"}
          >
            {/* tiny speaker icon */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {muted ? (
                <>
                  <path d="M11 5l-4 4H4v6h3l4 4z" />
                  <path d="M19 9l-6 6M13 9l6 6" />
                </>
              ) : (
                <>
                  <path d="M11 5l-4 4H4v6h3l4 4z" />
                  <path d="M15 9a5 5 0 010 6" />
                  <path d="M17 7a8 8 0 010 10" />
                </>
              )}
            </svg>
          </button>
        )}
      </div>

      {/* content */}
      <div className={`p-3 sm:p-4 ${featured ? "lg:p-5" : ""}`}>
        <div className="flex items-center gap-2">
          <span
            className="w-9 h-9 grid place-items-center rounded-full"
            style={{
              background: `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)`,
              border: `1px solid ${BRAND.border}`,
            }}
          >
            <Icon size={18} />
          </span>

          <div className="flex-1 min-w-0">
            <div className="text-sm sm:text-[15px] font-semibold truncate" style={{ color: BRAND.text }}>
              {data.title}
            </div>
            {(data.count || data.sub) && (
              <div className="text-[11px] sm:text-xs truncate" style={{ color: BRAND.subtext }}>
                {data.count ? `${data.count} items` : data.sub}
              </div>
            )}
          </div>

          {/* subtle arrow */}
          <svg
            width="16" height="16" viewBox="0 0 24 24"
            className="opacity-60 group-hover:translate-x-0.5 transition-transform"
            fill="none" stroke="currentColor" strokeWidth="2"
          >
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </div>

        {/* tags (optional) */}
        {!!data.tags?.length && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {data.tags.map((t, idx) => (
              <span
                key={idx}
                className="text-[10px] rounded-full px-2 py-0.5"
                style={{
                  border: `1px solid ${BRAND.border}`,
                  background: "linear-gradient(180deg,#fafafa,#ffffff)",
                  color: "#334155",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
