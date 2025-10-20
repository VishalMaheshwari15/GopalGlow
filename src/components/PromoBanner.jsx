import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BRAND } from "./brand";

/**
 * PromoBannerUltraX – Hyper‑premium festival banner (single file)
 * Additions vs previous:
 * 1) Live countdown with graceful fallback
 * 2) Mouse‑spotlight with parallax tilt (prefers‑reduced‑motion safe)
 * 3) Auto‑scrolling perks marquee (GPU‑friendly)
 * 4) Confetti burst on CTA click (no libs, cleans itself up)
 * 5) Mini product strip (optional) with hover lift
 */
export default function PromoBannerUltraX() {
  const endAt = useMemo(() => {
    // Default: 7 days from now. Pass a date via window.__BANNER_END__ if you like.
    const custom = typeof window !== "undefined" && window.__BANNER_END__;
    return custom ? new Date(custom) : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  }, []);

  const cardRef = useRef(null);
  const [confetti, setConfetti] = useState([]);
  const rm = useReducedMotion();

  // Spotlight position
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouse = (e) => {
    if (rm) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
    // Parallax tilt
    const tiltX = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * -6;
    const tiltY = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 6;
    cardRef.current.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  };
  const handleLeave = () => {
    setSpot((s) => ({ ...s, active: false }));
    if (cardRef.current) cardRef.current.style.transform = "none";
  };

  // Confetti spawner
  const boom = () => {
    if (rm) return;
    const id = crypto.randomUUID?.() || String(Math.random());
    const pieces = Array.from({ length: 26 }).map((_, i) => ({
      id: `${id}-${i}`,
      x: 50 + (Math.random() * 20 - 10),
      y: 50 + (Math.random() * 10 - 5),
      r: 4 + Math.random() * 6,
      dx: Math.random() * 140 - 70,
      dy: Math.random() * -120 - 60,
      rot: Math.random() * 720 - 360,
      delay: Math.random() * 80,
      hue: 160 + Math.floor(Math.random() * 60), // peacocky range
    }));
    setConfetti((c) => [...c, ...pieces]);
    setTimeout(() => {
      setConfetti((c) => c.filter((p) => !p.id.startsWith(id)));
    }, 2000);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
      <StyleBlock />

      <div className="relative rounded-[22px] p-[2px] _lux-border overflow-hidden will-change-transform">
        {/* Sheen */}
        <div aria-hidden className="absolute inset-0 -z-10 _sheen" />

        {/* Glass card */}
        <div
          ref={cardRef}
          className="relative rounded-[20px] overflow-hidden transition-transform duration-300"
          onMouseMove={handleMouse}
          onMouseLeave={handleLeave}
          style={{
            background: `linear-gradient(130deg, ${BRAND.goldFrom}1A, ${BRAND.goldTo}14), radial-gradient(120% 120% at 0% 0%, ${BRAND.peacockFrom}12 0%, transparent 60%), radial-gradient(120% 120% at 100% 100%, ${BRAND.peacockTo}12 0%, transparent 60%)`,
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          {/* Spotlight */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-0 ${spot.active ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
            style={{
              background: rm
                ? "none"
                : `radial-gradient(300px 220px at ${spot.x}% ${spot.y}%, ${BRAND.goldFrom}26, transparent 60%)`,
            }}
          />

          {/* Decorative layers */}
          <div aria-hidden className="absolute inset-0 opacity-[.08] _noise" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[.07]"
            style={{
              backgroundImage:
                "linear-gradient(transparent 23px, rgba(255,255,255,.18) 24px), linear-gradient(90deg, transparent 23px, rgba(255,255,255,.18) 24px)",
              backgroundSize: "24px 24px",
            }}
          />
          <Bokeh brand={BRAND} />
          <FiligreeCorner side="tl" color1={BRAND.goldFrom} color2={BRAND.goldTo} />
          <FiligreeCorner side="br" color1={BRAND.goldFrom} color2={BRAND.goldTo} />

          {/* Content grid */}
          <div className="relative z-[1] grid gap-6 p-6 sm:p-8 lg:p-10 sm:grid-cols-[1fr_auto] sm:items-center">
            {/* Left column */}
            <div className="space-y-4">
              <Badge brand={BRAND}>Limited • Festive Days</Badge>

              <h3 className="text-3xl sm:text-4xl font-black leading-[1.1] tracking-tight _emboss" style={{ color: BRAND.text }}>
                Festival Combo Offer
              </h3>

              <p className="text-base sm:text-lg" style={{ color: BRAND.subtext }}>
                2 items pe <span className="font-semibold" style={{ color: BRAND.text }}>flat ₹150 OFF</span> • Auto‑applied at checkout
              </p>

              {/* Marquee perks */}
              <Marquee brand={BRAND} items={["⏱️ Fast dispatch","✨ Premium quality","💳 COD available","🔁 Easy returns","🧵 In‑house QA","🚚 Pan‑India shipping"]} />

              {/* Mini product strip (optional: swap thumbs) */}
              <ThumbStrip brand={BRAND} />
            </div>

            {/* Right column */}
            <div className="justify-self-start sm:justify-self-end flex flex-col items-stretch gap-3 min-w-[240px]">
              <Countdown endAt={endAt} brand={BRAND} />

              <Link
                to="/?tag=festival"
                onClick={boom}
                className="group relative inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-semibold focus:outline-none focus-visible:ring-2 _cta"
                style={{
                  color: "white",
                  backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
                  boxShadow: `0 14px 28px -12px ${BRAND.peacockTo}99`,
                }}
              >
                <span className="relative z-[2]">Shop Combo</span>
                <span aria-hidden className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{
                  background: `radial-gradient(120% 120% at 50% -10%, ${BRAND.goldFrom}33 0%, transparent 60%)`,
                }} />
                <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl _no-motion">
                  <span className="absolute -inset-1 h-full w-1/2 opacity-0 group-hover:opacity-40 _shimmer" />
                </span>
                <span aria-hidden className="absolute -inset-[2px] rounded-[14px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{
                  backgroundImage: `linear-gradient(135deg, ${BRAND.goldFrom}, ${BRAND.goldTo})`,
                }} />
              </Link>

              <Link
                to="/collections/festive"
                className="relative inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border"
                style={{ color: BRAND.text, borderColor: BRAND.border, background: `${BRAND.goldFrom}0D` }}
              >
                Browse festive picks
              </Link>

              <p className="text-[11px] sm:text-xs text-center" style={{ color: BRAND.subtext }}>
                No coupon needed • Auto discount on eligible carts
              </p>
            </div>
          </div>

          {/* Ribbon */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-12 top-7 rotate-45 px-10 py-[7px] text-[10px] font-bold tracking-[0.18em] rounded-full"
            style={{ color: "#fff", background: `linear-gradient(135deg, ${BRAND.goldFrom}, ${BRAND.goldTo})`, boxShadow: `0 14px 28px -12px ${BRAND.goldTo}99` }}
          >
            FESTIVE SALE
          </div>

          {/* Confetti layer */}
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            {confetti.map((p) => (
              <span
                key={p.id}
                className="absolute _confetti"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: p.r,
                  height: p.r,
                  background: `linear-gradient(135deg, hsl(${p.hue} 80% 55%), ${BRAND.goldTo})`,
                  animationDelay: `${p.delay}ms`,
                  "--dx": `${p.dx}px`,
                  "--dy": `${p.dy}px`,
                  "--rot": `${p.rot}deg`,
                }}
              />
            ))}
          </div>

          <GoldDust brand={BRAND} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Hooks ---------------- */
function useReducedMotion() {
  const [pref, setPref] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => setPref(!!mq.matches);
    upd();
    mq.addEventListener?.("change", upd);
    return () => mq.removeEventListener?.("change", upd);
  }, []);
  return pref;
}

/* ---------------- Small atoms ---------------- */
function Badge({ brand, children }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] sm:text-xs font-semibold tracking-wide"
      style={{ borderColor: brand.border, color: brand.text, background: `linear-gradient(135deg, ${brand.goldFrom}16, ${brand.goldTo}12)` }}
    >
      <span aria-hidden className="inline-block h-2 w-2 rounded-full" style={{ background: `linear-gradient(135deg, ${brand.peacockFrom}, ${brand.peacockTo})` }} />
      {children}
    </span>
  );
}

function Bokeh({ brand }) {
  return (
    <div className="absolute inset-0 pointer-events-none _no-motion">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: `${20 + i * 10}%`,
            height: `${20 + i * 10}%`,
            left: i === 0 ? "-6%" : i === 1 ? "60%" : "auto",
            right: i === 2 ? "-8%" : "auto",
            top: i === 1 ? "-14%" : i === 0 ? "20%" : "auto",
            bottom: i === 2 ? "-18%" : "auto",
            background: `radial-gradient(circle at 30% 30%, ${brand.peacockFrom}40, transparent 60%)`,
            filter: "saturate(115%)",
          }}
        />
      ))}
    </div>
  );
}

function GoldDust({ brand }) {
  return (
    <div className="absolute inset-0 pointer-events-none _no-motion">
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${8 + (i * 7) % 84}%`,
            top: `${12 + (i * 11) % 70}%`,
            width: `${5 + (i % 3) * 3}px`,
            height: `${5 + (i % 3) * 3}px`,
            background: `linear-gradient(135deg, ${brand.goldFrom}, ${brand.goldTo})`,
            opacity: 0.35,
            filter: "blur(.3px)",
            animation: `floaty ${6 + (i % 5)}s ease-in-out ${i * 0.18}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function FiligreeCorner({ side, color1, color2 }) {
  const pos = side === "tl" ? { top: 0, left: 0, transform: "translate(-35%, -35%) rotate(0deg)" } : { bottom: 0, right: 0, transform: "translate(35%, 35%) rotate(180deg)" };
  return (
    <svg aria-hidden width="220" height="220" viewBox="0 0 200 200" className="absolute opacity-30" style={{ ...pos }}>
      <defs>
        <linearGradient id={`g-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color1} />
          <stop offset="100%" stopColor={color2} />
        </linearGradient>
      </defs>
      <path d="M10 100 C40 20, 160 20, 190 100 C160 180, 40 180, 10 100 Z" fill="none" stroke={`url(#g-${side})`} strokeWidth="2.2" />
      <circle cx="100" cy="100" r="18" fill={`url(#g-${side})`} opacity=".45" />
      <circle cx="160" cy="60" r="6" fill={`url(#g-${side})`} opacity=".7" />
      <circle cx="40" cy="140" r="4" fill={`url(#g-${side})`} opacity=".7" />
    </svg>
  );
}

function Countdown({ endAt, brand }) {
  const rm = useReducedMotion();
  const [t, setT] = useState(diff());
  function diff() {
    const now = new Date();
    const ms = Math.max(0, endAt - now);
    const d = Math.floor(ms / 86400000);
    const h = Math.floor((ms % 86400000) / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    return { d, h, m, s };
  }
  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(id);
  }, [endAt]);
  return (
    <div className="rounded-xl px-4 py-2 text-center border" style={{ borderColor: brand.border, background: `${brand.goldFrom}10` }}>
      <span className="text-[11px] uppercase tracking-wide" style={{ color: brand.subtext }}>Ends in</span>
      <div className="mt-1 flex items-center justify-center gap-2">
        {[
          [t.d, "D"],
          [t.h, "H"],
          [t.m, "M"],
          [t.s, "S"],
        ].map(([v, label], i) => (
          <div key={i} className="min-w-[52px] rounded-lg px-2 py-1.5 border" style={{ borderColor: brand.border, background: `${brand.goldTo}12`, color: BRAND.text }}>
            <div className="text-lg font-extrabold leading-none _flip" style={{ animationPlayState: rm ? "paused" : "running" }}>{String(v).padStart(2, "0")}</div>
            <div className="text-[10px] opacity-70">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Marquee({ items, brand }) {
  return (
    <div className="relative overflow-hidden rounded-xl border" style={{ borderColor: brand.border, background: `${brand.goldFrom}0D` }}>
      <div className="_marquee py-2 whitespace-nowrap">
        {items.concat(items).map((t, i) => (
          <span key={i} className="inline-flex items-center gap-2 mx-4 text-sm" style={{ color: BRAND.text }}>
            <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: `linear-gradient(135deg, ${brand.peacockFrom}, ${brand.peacockTo})` }} />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function ThumbStrip({ brand }) {
  const thumbs = [
    // Swap these with your SKU thumbs
    "https://images.unsplash.com/photo-1592878849125-8f1b57fb0c19?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1617038260897-3d0c2b0c70c8?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542060748-10c28b62716b?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1620331311529-3e0aaf645ed9?q=80&w=300&auto=format&fit=crop",
  ];
  return (
    <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
      {thumbs.map((src, i) => (
        <div key={i} className="relative overflow-hidden rounded-lg border transition-transform duration-300 hover:-translate-y-0.5" style={{ borderColor: brand.border }}>
          <img src={src} alt="featured" className="h-20 w-full object-cover" loading="lazy" />
          <div aria-hidden className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity" style={{ background: `radial-gradient(80% 60% at 50% 0%, ${brand.goldFrom}22, transparent)` }} />
        </div>
      ))}
    </div>
  );
}

/* ---------------- Styles ---------------- */
function StyleBlock() {
  return (
    <style>{`
      @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
      @keyframes floaty { 0% { transform: translateY(0) scale(1); opacity:.28;} 50% { transform: translateY(-8px) scale(1.02); opacity:.46;} 100% { transform: translateY(0) scale(1); opacity:.28;} }
      @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      @keyframes conf { to { transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); opacity: 0; } }
      ._marquee { display: inline-block; min-width: 200%; animation: marquee 18s linear infinite; }
      ._no-motion { @media (prefers-reduced-motion: reduce) { animation: none !important; transition: none !important; } }
      ._lux-border { background: conic-gradient(from 160deg, transparent, rgba(255,255,255,.15) 25%, transparent 35%) padding-box, linear-gradient(135deg, ${BRAND.goldFrom}, ${BRAND.goldTo}) border-box; border: 0 solid transparent; }
      ._sheen { background: radial-gradient(120% 60% at 0% 0%, rgba(255,255,255,.18), transparent 60%), radial-gradient(120% 60% at 100% 100%, rgba(255,255,255,.12), transparent 60%); }
      ._shimmer { background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent); animation: shimmer 1.8s linear infinite; }
      ._emboss { text-shadow: 0 1px 0 ${BRAND.goldFrom}22, 0 2px 12px ${BRAND.goldTo}22; letter-spacing: -0.01em; }
      ._cta { transition: transform .18s ease, box-shadow .3s ease; }
      ._cta:hover { transform: translateY(-1px); box-shadow: 0 18px 36px -18px ${BRAND.peacockTo}CC; }
      ._noise { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='64' height='64' filter='url(%23n)' opacity='.8'/%3E%3C/svg%3E"); mix-blend-mode: soft-light; }
      ._confetti { border-radius: 999px; will-change: transform, opacity; animation: conf 1.6s cubic-bezier(.12,.62,.15,1) forwards; }
      ._flip { transform: translateZ(0); }
    `}</style>
  );
}
