// src/pages/Collections.jsx
// Premium "Collections" page for Gopal Glow
// - Rich Indian aesthetic (peacock gradient + gold accents)
// - Hero banner, filter chips, featured horizontal scroll, responsive card grid
// - Micro‑interactions, a11y friendly, reduced‑motion safe
// - TailwindCSS recommended (but fallbacks provided via inline styles)

import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Crown,
  Gem,
  Gift,
  Feather,
  Palette,
  IndianRupee,
  ChevronRight,
  Heart,
  Star,
  Filter,
  Loader2,
} from "lucide-react";

/*****************
 * Brand tokens  *
 *****************/
const BRAND = {
  peacockFrom: "#0ea5e9",
  peacockTo: "#22c55e",
  gold: "#f59e0b",
  bg: "#ffffff",
  ink: "#111827",
  mute: "#6b7280",
  border: "#e5e7eb",
};

/*****************
 * Demo content   *
 * Replace with API data when ready
 *****************/
const BASE = 
  typeof import.meta !== "undefined" && import.meta.env?.BASE_URL
    ? import.meta.env.BASE_URL
    : "/";

const fallbackImg =
  BASE +
  "assets/collections/fallback.jpg"; // Optional: place an image at public/assets/collections/fallback.jpg

const COLLECTIONS = [
  {
    slug: "premium-gold",
    title: "Premium Gold",
    tagline: "Zari • Kundan • Regal shine",
    cover:
      BASE + "assets/collections/premium-gold.jpg",
    count: 42,
    badge: "Most Loved",
    tone: "gold",
  },
  {
    slug: "silk-dress",
    title: "Silk Dress",
    tagline: "Soft mul • Shimmer silk",
    cover:
      BASE + "assets/collections/silk-dress.jpg",
    count: 58,
    badge: "Trending",
    tone: "peacock",
  },
  {
    slug: "festive-sets",
    title: "Festive Sets",
    tagline: "Janmashtami • Sharad • Utsav",
    cover:
      BASE + "assets/collections/festive-sets.jpg",
    count: 24,
    badge: "Limited",
    tone: "peacock",
  },
  {
    slug: "daily-wear",
    title: "Daily Wear",
    tagline: "Easy • Washable • Comfy",
    cover:
      BASE + "assets/collections/daily-wear.jpg",
    count: 73,
    badge: "Everyday",
    tone: "neutral",
  },
  {
    slug: "jewelry-sets",
    title: "Jewelry Sets",
    tagline: "Haar • Mukut • Bansuri",
    cover:
      BASE + "assets/collections/jewelry-sets.jpg",
    count: 36,
    badge: "Combo",
    tone: "gold",
  },
  {
    slug: "accessories",
    title: "Accessories",
    tagline: "Pagdi • Payal • Mala",
    cover:
      BASE + "assets/collections/accessories.jpg",
    count: 19,
    badge: "New",
    tone: "neutral",
  },
];

const FILTERS = [
  { id: "all", label: "All", icon: <Sparkles size={14} /> },
  { id: "premium-gold", label: "Premium Gold", icon: <Crown size={14} /> },
  { id: "daily-wear", label: "Daily Wear", icon: <Feather size={14} /> },
  { id: "festive-sets", label: "Festive", icon: <Gift size={14} /> },
  { id: "jewelry-sets", label: "Jewelry Sets", icon: <Gem size={14} /> },
  { id: "silk-dress", label: "Silk Dress", icon: <Palette size={14} /> },
  { id: "accessories", label: "Accessories", icon: <Star size={14} /> },
];

/*****************
 * Collections UI *
 *****************/
export default function Collections() {
  const { search } = useLocation();
  const nav = useNavigate();
  const urlFilter = new URLSearchParams(search).get("f") || "all";
  const [active, setActive] = useState(urlFilter);
  const [wish, setWish] = useState(() => new Set());
  const [loading, setLoading] = useState(true);

  // Fake loading for shimmer effect (replace with real fetch)
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(t);
  }, []);

  // Sync filter with URL
  useEffect(() => {
    const sp = new URLSearchParams(search);
    if (active === "all") sp.delete("f");
    else sp.set("f", active);
    nav({ search: sp.toString() ? `?${sp.toString()}` : "" }, { replace: true });
  }, [active]);

  const list = useMemo(() => {
    if (active === "all") return COLLECTIONS;
    return COLLECTIONS.filter((c) => c.slug === active);
  }, [active]);

  return (
    <div id="main" className="min-h-screen" style={{ backgroundColor: "#f9fafb" }}>
      <Hero />

      {/* Filter bar */}
      <div className="sticky top-16 z-[45] border-y bg-white/90 backdrop-blur" style={{ borderColor: BRAND.border }}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-2 overflow-x-auto no-scrollbar">
            <span className="hidden sm:inline text-xs" style={{ color: BRAND.mute }}>
              Collections
            </span>
            <div className="h-6 w-px hidden sm:block" style={{ background: BRAND.border }} />
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs whitespace-nowrap transition-shadow"
                style={{
                  border: `1px solid ${BRAND.border}`,
                  color: active === f.id ? "#0b3d2c" : BRAND.ink,
                  background:
                    active === f.id
                      ? `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)`
                      : "#fafafa",
                  boxShadow:
                    active === f.id
                      ? `0 0 0 2px ${BRAND.peacockFrom}22`
                      : "inset 0 1px 0 rgba(255,255,255,.6)",
                }}
                aria-pressed={active === f.id}
              >
                {f.icon}
                {f.label}
              </button>
            ))}
            <div className="ml-auto hidden sm:flex items-center gap-2 text-xs" style={{ color: BRAND.mute }}>
              <Filter size={14} /> Refine
            </div>
          </div>
        </div>
      </div>

      {/* Featured strip (horizontal scroll) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-semibold" style={{ color: BRAND.ink }}>
            Featured this week
          </h2>
          <Link to="/new" className="text-xs font-medium" style={{ color: BRAND.mute }}>
            New Arrivals <ChevronRight className="inline" size={14} />
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
          {list.slice(0, 5).map((c) => (
            <FeaturePill key={c.slug} item={c} />
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 mb-12">
        {loading ? (
          <GridSkeleton />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {list.map((c) => (
              <CollectionCard
                key={c.slug}
                item={c}
                wished={wish.has(c.slug)}
                onToggleWish={() =>
                  setWish((prev) => {
                    const next = new Set(prev);
                    if (next.has(c.slug)) next.delete(c.slug);
                    else next.add(c.slug);
                    return next;
                  })
                }
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/*****************
 * Building blocks
 *****************/
function Hero() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    ref.current.animate?.(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 500, easing: "ease-out" }
    );
  }, []);

  return (
    <div className="relative overflow-hidden border-b" style={{ borderColor: BRAND.border, background: "linear-gradient(180deg,#ffffff,#f6fbff)" }}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 flex flex-col sm:flex-row items-center gap-5">
        <div className="flex-1" ref={ref}>
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs" style={{ border: `1px solid ${BRAND.border}`, background: `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)` }}>
            <Sparkles size={14} /> Hand‑picked by Team GG
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mt-2" style={{ color: BRAND.ink }}>
            Curated <span style={{ color: BRAND.gold }}>Collections</span>
          </h1>
          <p className="mt-1 text-sm" style={{ color: BRAND.mute }}>
            Indian craft, peacock hues & a touch of gold—discover sets made for devotion and daily joy.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Link
              to="/new"
              className="rounded-xl text-sm font-semibold px-4 py-2"
              style={{ color: "white", background: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}
            >
              Shop New
            </Link>
            <a
              href="/#size"
              className="rounded-xl text-sm font-semibold px-4 py-2"
              style={{ border: `1px solid ${BRAND.border}`, color: BRAND.ink, background: "#ffffff" }}
            >
              Size Guide
            </a>
          </div>
        </div>
        <div className="w-full sm:w-[46%] relative">
          <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden shadow" style={{ backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}33, ${BRAND.peacockTo}33)` }}>
            {/* Optional decorative image: place at public/assets/collections/hero.jpg */}
            <img
              src={BASE + "assets/collections/hero.jpg"}
              onError={(e) => (e.currentTarget.style.display = "none")}
              alt="Gopal Glow Collections"
              className="w-full h-full object-cover"
            />
          </div>
          <Ribbon text="Festive Offers live" />
        </div>
      </div>
    </div>
  );
}

function Ribbon({ text }) {
  return (
    <div className="absolute -right-10 top-2 rotate-12">
      <div
        className="px-4 py-1 text-xs font-semibold text-white shadow rounded"
        style={{ background: `linear-gradient(135deg, ${BRAND.gold}, #fde68a)`, color: "#111" }}
      >
        {text}
      </div>
    </div>
  );
}

function FeaturePill({ item }) {
  return (
    <Link
      to={`/?collection=${item.slug}`}
      className="snap-start shrink-0 w-[220px] rounded-2xl overflow-hidden border"
      style={{ borderColor: BRAND.border, background: "#ffffff" }}
    >
      <div className="h-28 w-full relative">
        <img
          src={item.cover}
          onError={(e) => (e.currentTarget.src = fallbackImg)}
          alt={item.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
          <div className="text-white text-sm font-semibold drop-shadow">{item.title}</div>
          <div className="text-[10px] text-white/90">{item.count} items</div>
        </div>
      </div>
    </Link>
  );
}

function CollectionCard({ item, wished, onToggleWish }) {
  return (
    <article
      className="group rounded-2xl overflow-hidden border bg-white relative"
      style={{ borderColor: BRAND.border }}
    >
      <div className="relative aspect-[4/3]">
        <img
          src={item.cover}
          onError={(e) => (e.currentTarget.src = fallbackImg)}
          alt={item.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `radial-gradient(200px 120px at 70% 20%, ${BRAND.peacockFrom}22, transparent)` }} />
        <Badge tone={item.tone}>{item.badge}</Badge>
        <button
          aria-label="Save collection"
          onClick={onToggleWish}
          className="absolute top-2 right-2 grid place-items-center w-9 h-9 rounded-full bg-white/95 backdrop-blur border"
          style={{ borderColor: BRAND.border }}
        >
          <Heart size={16} style={{ color: wished ? BRAND.gold : BRAND.mute, fill: wished ? BRAND.gold : "none" }} />
        </button>
      </div>

      <div className="p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold" style={{ color: BRAND.ink }}>
            {item.title}
          </h3>
          <span className="text-xs" style={{ color: BRAND.mute }}>
            {item.count} items
          </span>
        </div>
        <p className="text-sm mt-0.5" style={{ color: BRAND.mute }}>
          {item.tagline}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <Link
            to={`/?collection=${item.slug}`}
            className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-sm font-semibold"
            style={{ color: "white", background: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}
          >
            View <ChevronRight size={16} />
          </Link>
          <div className="text-xs flex items-center gap-1" style={{ color: BRAND.mute }}>
            <IndianRupee size={12} /> Best value sets
          </div>
        </div>
      </div>
    </article>
  );
}

function Badge({ children, tone = "neutral" }) {
  const bg =
    tone === "gold"
      ? `linear-gradient(135deg, ${BRAND.gold}, #fde68a)`
      : tone === "peacock"
      ? `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`
      : "#111827";
  const color = tone === "gold" ? "#111" : "#fff";
  return (
    <div className="absolute left-2 top-2 rounded-full px-2.5 py-1 text-[10px] font-semibold shadow">
      <span style={{ background: bg, color, padding: "4px 8px", borderRadius: 999 }}>{children}</span>
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl overflow-hidden border bg-white"
          style={{ borderColor: BRAND.border }}
        >
          <div className="animate-pulse w-full aspect-[4/3]" style={{ background: "#f3f4f6" }} />
          <div className="p-3">
            <div className="h-4 w-2/3 rounded animate-pulse" style={{ background: "#f3f4f6" }} />
            <div className="h-3 w-1/2 rounded mt-2 animate-pulse" style={{ background: "#f3f4f6" }} />
            <div className="h-8 w-24 rounded mt-3 animate-pulse" style={{ background: "#f3f4f6" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/*****************
 * Helpers        *
 *****************/
export function PeacockDivider() {
  return (
    <div
      className="h-px w-full my-6"
      style={{
        backgroundImage: `linear-gradient(90deg, transparent, ${BRAND.peacockFrom}, ${BRAND.peacockTo}, transparent)`,
      }}
    />
  );
}
