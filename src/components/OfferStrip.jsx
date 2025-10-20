import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Gift, Truck, IndianRupee, Sparkles, X } from "lucide-react";

// Match your brand
const BRAND = {
  bg: "#ffffff",
  text: "#0b1220",
  border: "#e5e7eb",
  peacockFrom: "#0ea5e9",
  peacockTo: "#22c55e",
};

const STORAGE_KEY = "gg_offer_strip_dismissed";

const DEFAULTS = [
  { icon: <Gift size={14} />, text: "Festive Combo: 2 pe ₹150 OFF", to: "/?tag=festival" },
  { icon: <Truck size={14} />, text: "₹999+ pe Free Shipping", to: "/#shipping" },
  { icon: <IndianRupee size={14} />, text: "UPI Extra 3% OFF", to: "/#offers" },
  { icon: <Sparkles size={14} />, text: "Premium Gold Edit • Limited", to: "/?tag=premium" },
];

export default function OfferStripPro({
  items,
  speedSec = 22,           // lower = faster
  sticky = true,            // stick to top
  dismissible = true,
  edgeGlow = true,
  className = "",
}) {
  const [hidden, setHidden] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY) === "1"; } catch { return false; }
  });
  const prefersReduced = usePrefersReducedMotion();
  const list = useMemo(() => (items?.length ? items : DEFAULTS), [items]);

  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.style.setProperty("--gg-speed", `${Math.max(8, speedSec)}s`);
  }, [speedSec]);

  if (hidden) return null;

  return (
    <div
      id="offers"
      className={className}
      style={{
        position: sticky ? "sticky" : "relative",
        top: 0,
        zIndex: 55,
        overflow: "hidden",
        borderBottom: `1px solid ${BRAND.border}`,
        background: "linear-gradient(180deg,#fdfdfd,#ffffff)",
      }}
      role="region"
      aria-label="Current offers"
    >
      {/* edge fades */}
      {edgeGlow && !prefersReduced && (
        <>
          <div
            aria-hidden
            style={{
              position: "absolute", inset: "0 auto 0 0", width: 64,
              background: "linear-gradient(90deg, rgba(255,255,255,1), rgba(255,255,255,0))",
              pointerEvents: "none",
            }}
          />
          <div
            aria-hidden
            style={{
              position: "absolute", inset: "0 0 0 auto", width: 64,
              background: "linear-gradient(270deg, rgba(255,255,255,1), rgba(255,255,255,0))",
              pointerEvents: "none",
            }}
          />
        </>
      )}

      {/* dismiss button */}
      {dismissible && (
        <button
          aria-label="Hide offers"
          onClick={() => {
            setHidden(true);
            try { localStorage.setItem(STORAGE_KEY, "1"); } catch {}
          }}
          style={{
            position: "absolute", right: 8, top: 6,
            display: "grid", placeItems: "center",
            height: 28, width: 28, borderRadius: 8,
            border: `1px solid ${BRAND.border}`, background: "#fff",
          }}
        >
          <X size={14} />
        </button>
      )}

      {/* marquee or static */}
      {prefersReduced ? (
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "8px 16px" }}>
          <div style={{ display: "flex", gap: 8, overflowX: "auto" }}>
            {list.map((o, i) => (
              <Link
                key={i}
                to={o.to}
                style={{
                  flex: "0 0 auto",
                  display: "inline-flex", alignItems: "center", gap: 8,
                  border: `1px solid ${BRAND.border}`,
                  borderRadius: 999, padding: "6px 12px", fontSize: 12, color: BRAND.text,
                  background: "linear-gradient(180deg,#fafafa,#ffffff)",
                  WebkitTapHighlightColor: "transparent",
                }}
              >
                <span style={{ opacity: .7 }}>{o.icon}</span>
                <span>{o.text}</span>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{ padding: "8px 0", userSelect: "none" }}
        >
          <div
            ref={trackRef}
            style={{
              display: "flex",
              gap: 32,
              whiteSpace: "nowrap",
              color: BRAND.text,
              animation: "gg-marquee var(--gg-speed, 22s) linear infinite",
              animationPlayState: paused ? "paused" : "running",
              willChange: "transform",
              paddingInline: 8,
            }}
          >
            {[...list, ...list].map((o, i) => (
              <Link
                key={i}
                to={o.to}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8, paddingInline: 8,
                  textDecoration: "none", color: BRAND.text,
                  WebkitTapHighlightColor: "transparent",
                }}
              >
                <span style={{ opacity: .7 }}>{o.icon}</span>
                <span style={{ fontSize: 12 }}>{o.text}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* keyframes + scrollbar hide (scoped) */}
      <style>{`
        @keyframes gg-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        #offers ::-webkit-scrollbar { display: none; }
        #offers { scrollbar-width: none; -ms-overflow-style: none; }
      `}</style>
    </div>
  );
}

function usePrefersReducedMotion() {
  const [pref, setPref] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setPref(!!mq.matches);
    on();
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return pref;
}
