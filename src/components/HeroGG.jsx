// src/components/HeroBannerGGSupreme.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ShieldCheck, Truck, IndianRupee, Sparkles, Play, Volume2, VolumeX } from "lucide-react";

/* ---------------- Brand palette ---------------- */
export const BRAND = {
  text: "#0b1220",
  subtext: "#475569",
  border: "#e5e7eb",
  peacockFrom: "#0ea5e9",
  peacockTo: "#22c55e",
  goldFrom: "#f59e0b",
  goldTo: "#fde68a",
  cream: "#fff8ea",
  darkBg: "#0a0f14",
  darkCard: "rgba(20,24,28,.64)",
};

/* ---------------- Small utilities ---------------- */
const isVideoUrl = (u = "") => /\.(mp4|webm|ogg)(\?.*)?$/i.test(u);
function useReduced() {
  const [reduced, set] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => set(!!mq.matches);
    on();
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return reduced;
}
function useIntersectionPlay(ref, { enabled = true } = {}) {
  useEffect(() => {
    if (!enabled || !ref.current) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (el.tagName !== "VIDEO") return;
          if (e.isIntersecting) el.play?.();
          else el.pause?.();
        });
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, enabled]);
}
const auraBg = (dark) => ({
  background: `radial-gradient(60% 50% at 50% -10%, ${dark ? "#0ea5e933" : "#0ea5e92b"}, transparent 60%),
               radial-gradient(50% 40% at 85% 10%, ${dark ? "#22c55e33" : "#22c55e2b"}, transparent 60%)`,
  filter: "saturate(1.05)",
});

/* ---------------- Accent atoms ---------------- */
function GoldFoil({ children }) {
  return (
    <span
      className="bg-clip-text text-transparent"
      style={{
        backgroundImage: `conic-gradient(from 8deg at 20% 20%, ${BRAND.goldFrom}, ${BRAND.goldTo}, ${BRAND.goldFrom})`,
      }}
    >
      {children}
    </span>
  );
}
function ShimmerEdge({ radius = "2xl" }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute -inset-px rounded-${radius}`}
      style={{
        background: `linear-gradient(90deg, transparent, ${BRAND.peacockFrom}, ${BRAND.peacockTo}, transparent)`,
        WebkitMask: "linear-gradient(#000,#000) content-box,linear-gradient(#000,#000)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        padding: 1,
      }}
    />
  );
}
function Grain() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 mix-blend-overlay opacity-[.14] pointer-events-none"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'>\
<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/><feComponentTransfer><feFuncA type='table' tableValues='0 0 .25 0'/></feComponentTransfer></filter>\
<rect width='100%' height='100%' filter='url(%23n)'/>\
</svg>\")",
      }}
    />
  );
}
function Mandala({ dark }) {
  // subtle Indian motif in top-left
  const c = dark ? "#ffffff22" : "#00000011";
  return (
    <svg
      aria-hidden
      className="absolute left-2 top-2 w-28 h-28 opacity-60"
      viewBox="0 0 120 120"
      fill="none"
      style={{ mixBlendMode: "overlay" }}
    >
      <circle cx="60" cy="60" r="46" stroke={c} strokeWidth="1" />
      <circle cx="60" cy="60" r="32" stroke={c} strokeWidth="1" />
      <circle cx="60" cy="60" r="18" stroke={c} strokeWidth="1" />
      {[...Array(12)].map((_, i) => {
        const a = (i * Math.PI * 2) / 12;
        const x = 60 + Math.cos(a) * 46;
        const y = 60 + Math.sin(a) * 46;
        return <circle key={i} cx={x} cy={y} r="1.6" fill={c} />;
      })}
    </svg>
  );
}

/* ---------------- Offer Ticker ---------------- */
function OfferTicker({ items = [] }) {
  if (!items.length) return null;
  return (
    <div className="absolute top-0 inset-x-0 z-[2]">
      <div
        className="h-9 flex items-center overflow-hidden"
        style={{
          background: `linear-gradient(90deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
          color: "white",
          boxShadow: "0 6px 18px rgba(0,0,0,.18)",
        }}
      >
        <div className="animate-[marquee_18s_linear_infinite] whitespace-nowrap text-xs sm:text-sm px-4">
          {items.concat(items).map((x, i) => (
            <span key={i} className="mx-6 inline-flex items-center gap-2">
              <Sparkles size={14} /> {x}
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
    </div>
  );
}

/* ---------------- Stat Strip ---------------- */
function StatStrip({ stats = [] }) {
  if (!stats.length) return null;
  return (
    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
      {stats.map((s, i) => (
        <div
          key={i}
          className="rounded-xl px-3 py-2 text-center"
          style={{ border: `1px solid ${BRAND.border}`, background: "linear-gradient(180deg,#fafafa,#ffffff)" }}
        >
          <div className="text-lg font-semibold" style={{ color: BRAND.text }}>{s.value}</div>
          <div className="text-[11px]" style={{ color: BRAND.subtext }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Main Component ---------------- */
/**
 * Props:
 * desktopSrc, mobileSrc, desktopSrcSet?, sizes? (for <picture>)
 * alt, headline (jsx|string), sub (string)
 * ctaPrimary {to,label}, ctaSecondary {to,label}
 * ribbon (string), badgeLine (string)
 * layout: "center" | "left" (default center)
 * dark?: boolean
 * offers?: string[] (ticker)
 * badges?: string[] (small round pills under CTAs)
 * stats?: {value,label}[]
 * showFloatingPill?: boolean  (e.g., "Made in India")
 * overlayIntensity?: 0..1
 */
export default function HeroBannerGGSupreme({
  desktopSrc = "/banners/hero-desktop.jpg",
  mobileSrc = "/banners/hero-mobile.jpg",
  desktopSrcSet,
  sizes = "(max-width: 640px) 100vw, 90vw",
  alt = "Gopal Glow premium banner",
  headline = <>Blessings in <GoldFoil>Every Thread</GoldFoil></>,
  sub = "Hand-finished poshaks, mukuts & bansuris — zari, stones & soft silks.",
  ctaPrimary = { to: "/?tag=premium", label: "Premium Gold" },
  ctaSecondary = { to: "/?c=Sets", label: "Festival Sets" },
  ribbon = "Janmashtami Offer • ₹150 OFF on 2+",
  badgeLine = "नयी फेस्टिव ड्रॉप • Premium Edit",
  layout = "center",
  dark = false,
  offers = ["Free Tilak & Moli", "COD + UPI Available", "Fast Shipping Pan-India"],
  badges = ["Premium Quality", "Hand-Finished", "Easy Returns"],
  stats = [
    { value: "50k+", label: "Happy Customers" },
    { value: "1–3 days", label: "Dispatch" },
    { value: "4.8★", label: "Avg. Rating" },
  ],
  showFloatingPill = true,
  overlayIntensity = 0.26,
}) {
  const reduced = useReduced();
  const mediaRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const video = isVideoUrl(desktopSrc);
  useIntersectionPlay(mediaRef, { enabled: video });

  // parallax + ken-burns
  const parallaxRef = useRef(null);
  useEffect(() => {
    if (reduced) return;
    const el = parallaxRef.current;
    if (!el) return;
    const on = () => {
      const y = window.scrollY || 0;
      const ease = Math.min(1, y / 900);
      el.style.transform = `translateY(${ease * -12}px) scale(${1 + ease * 0.02})`;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [reduced]);

  // dynamic contrast for dark mode
  const cardBg = dark ? BRAND.darkCard : "rgba(255,255,255,.72)";
  const textMain = dark ? "#e5edf6" : BRAND.text;
  const textSub = dark ? "#b7c2cc" : BRAND.subtext;

  const contentAlign =
    layout === "left"
      ? "items-start text-left"
      : "items-center text-center";

  return (
    <section className="relative w-full overflow-hidden" aria-label="Featured collection" style={{ background: dark ? BRAND.darkBg : "#fff" }}>
      {/* Offer ticker */}
      {offers?.length ? <OfferTicker items={offers} /> : null}

      {/* Peacock aura + pattern */}
      <div aria-hidden className="absolute inset-0" style={auraBg(dark)} />
      <Mandala dark={dark} />

      {/* MEDIA (video/picture) */}
      <div ref={parallaxRef} className="relative">
        {video ? (
          <video
            ref={mediaRef}
            className="w-full h-[64vh] md:h-[76vh] lg:h-[88vh] object-cover"
            style={{ minHeight: 520 }}
            src={desktopSrc}
            poster={mobileSrc}
            autoPlay
            muted={muted}
            loop
            playsInline
            aria-label={alt}
          />
        ) : (
          <picture className="block">
            <source media="(max-width: 640px)" srcSet={mobileSrc} />
            {desktopSrcSet ? (
              <img
                src={desktopSrc}
                srcSet={desktopSrcSet}
                sizes={sizes}
                alt={alt}
                className="w-full h-[64vh] md:h-[76vh] lg:h-[88vh] object-cover object-center"
                style={{
                  minHeight: 520,
                  transform: reduced ? "none" : "scale(1.04)",
                  transition: reduced ? "none" : "transform 18s ease",
                }}
              />
            ) : (
              <img
                src={desktopSrc}
                alt={alt}
                className="w-full h-[64vh] md:h-[76vh] lg:h-[88vh] object-cover object-center"
                style={{
                  minHeight: 520,
                  transform: reduced ? "none" : "scale(1.04)",
                  transition: reduced ? "none" : "transform 18s ease",
                }}
              />
            )}
          </picture>
        )}

        {/* vignettes + overlay */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              `linear-gradient(180deg, rgba(0,0,0,${overlayIntensity + 0.04}), rgba(0,0,0,0) 28%),
               linear-gradient(0deg, rgba(0,0,0,${overlayIntensity + 0.1}), rgba(0,0,0,0) 36%)`,
          }}
        />
      </div>

      {/* ribbon */}
      {ribbon && (
        <div className="absolute right-3 top-12 sm:right-6 sm:top-[4.5rem] z-[2]">
          <div
            className="rounded-full px-3 py-1 text-xs font-semibold shadow"
            style={{
              color: "#0b1220",
              backgroundImage: `linear-gradient(135deg, ${BRAND.goldFrom}, ${BRAND.goldTo})`,
              boxShadow: "0 8px 26px rgba(0,0,0,.25)",
            }}
          >
            {ribbon}
          </div>
        </div>
      )}

      {/* floating pill */}
      {showFloatingPill && (
        <div className="absolute left-3 bottom-24 sm:left-6 sm:bottom-28 z-[2]">
          <div
            className="rounded-full px-3 py-1 text-[11px] font-medium shadow"
            style={{
              color: dark ? "#0b1220" : "#0b1220",
              background: `linear-gradient(135deg, ${BRAND.goldFrom}, ${BRAND.goldTo})`,
            }}
          >
            🇮🇳 Made in India
          </div>
        </div>
      )}

      {/* video mute/unmute */}
      {video && (
        <button
          onClick={() => setMuted((m) => !m)}
          className="absolute right-3 bottom-24 sm:right-6 sm:bottom-28 z-[2] w-10 h-10 grid place-items-center rounded-full"
          style={{
            background: "rgba(255,255,255,.75)",
            border: `1px solid ${BRAND.border}`,
            backdropFilter: "saturate(1.1) blur(6px)",
          }}
          aria-label={muted ? "Unmute video" : "Mute video"}
          title={muted ? "Unmute" : "Mute"}
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      )}

      {/* content card */}
      <div className="absolute inset-0 grid place-items-center px-4 sm:px-6 lg:px-8">
        <div
          className={`max-w-2xl md:max-w-4xl w-full rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl relative flex flex-col ${contentAlign} gap-2`}
          style={{
            backdropFilter: "saturate(1.2) blur(9px)",
            background: cardBg,
            border: `1px solid ${dark ? "#1e293b66" : BRAND.border}`,
          }}
        >
          <ShimmerEdge radius="3xl" />
          <Grain />

          {badgeLine && (
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px]"
              style={{
                borderColor: BRAND.border,
                color: dark ? "#dbe5ef" : "#334155",
                background: dark ? "rgba(255,255,255,.08)" : "linear-gradient(180deg,#fafafa,#ffffff)",
              }}
            >
              <Sparkles size={14} /> {badgeLine}
            </div>
          )}

          <h1
            className={`mt-2 text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] ${layout === "left" ? "self-start" : "self-center"}`}
            style={{ color: textMain }}
          >
            {headline}
          </h1>

          <p className={`mt-1 text-sm sm:text-base max-w-3xl ${layout === "left" ? "self-start" : "self-center"}`} style={{ color: textSub }}>
            {sub}
          </p>

          {/* CTAs + Replay */}
          <div className={`mt-4 flex flex-wrap gap-3 ${layout === "left" ? "" : "justify-center"}`}>
            <Link
              to={ctaPrimary.to}
              className="group rounded-xl px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2"
              style={{
                color: "white",
                backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
                boxShadow: "0 12px 30px rgba(0,0,0,.18)",
              }}
            >
              <CrownMini />
              {ctaPrimary.label}
              <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              to={ctaSecondary.to}
              className="rounded-xl px-5 py-2.5 text-sm inline-flex items-center gap-2"
              style={{
                border: `1px solid ${BRAND.border}`,
                color: textMain,
                background: dark ? "rgba(255,255,255,.06)" : "linear-gradient(180deg,#fdfdfd,#ffffff)",
              }}
            >
              {ctaSecondary.label}
            </Link>

            {video && (
              <a
                href={desktopSrc}
                className="rounded-xl px-4 py-2.5 text-sm inline-flex items-center gap-2"
                style={{ border: `1px solid ${BRAND.border}`, color: textMain, background: dark ? "rgba(255,255,255,.06)" : "rgba(255,255,255,.7)" }}
              >
                <Play size={14} /> Replay
              </a>
            )}
          </div>

          {/* Pills / badges */}
          {!!badges?.length && (
            <div className={`mt-3 flex flex-wrap gap-2 ${layout === "left" ? "" : "justify-center"}`}>
              {badges.map((b, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px]"
                  style={{
                    border: `1px solid ${BRAND.border}`,
                    color: dark ? "#dbe5ef" : "#334155",
                    background: dark ? "rgba(255,255,255,.04)" : "linear-gradient(180deg,#fafafa,#ffffff)",
                  }}
                >
                  {b}
                </span>
              ))}
            </div>
          )}

          {/* Stat strip */}
          <StatStrip stats={stats} />
        </div>
      </div>

      {/* Bottom aura + hairline */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="h-8" aria-hidden style={{ background: `radial-gradient(60% 100% at 50% 120%, ${BRAND.peacockFrom}22, transparent)`, filter: "blur(8px)" }} />
        <div className="h-[2px] w-full" aria-hidden style={{ background: `linear-gradient(90deg, transparent, ${BRAND.peacockFrom}, ${BRAND.peacockTo}, transparent)` }} />
      </div>

      {/* styles: hide scrollbar for ticker duplicate */}
      <style>{`.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}`}</style>
    </section>
  );
}

/* ---------------- Tiny crown glyph ---------------- */
function CrownMini() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3 7l4 3 5-6 5 6 4-3v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"></path>
    </svg>
  );
}
