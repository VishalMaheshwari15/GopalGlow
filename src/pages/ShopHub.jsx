// src/pages/ShopHub.jsx
import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
// ✅ YOUR products.js has named exports (PRODUCTS, CATEGORIES)
import { PRODUCTS as allProducts } from "../data/products.js";

// ---- Brand tokens (light) ----
const BRAND = {
  text: "#111827",
  sub: "#6b7280",
  border: "#e5e7eb",
  from: "#0ea5e9",
  to: "#22c55e",
  gold: "#f59e0b",
};

// Quick links + rows (left panel)
const QUICK = [
  { label: "New", to: "/shop?tag=new" },
  { label: "Dresses", to: "/shop?c=Dresses" },
  { label: "Jewelry", to: "/shop?c=Jewelry" },
  { label: "Festival Sets", to: "/shop?c=Sets" },
  { label: "Size Guide", to: "/shop?size=guide" },
  { label: "Shipping", to: "/shop?info=shipping" },
];

const TAG_ROWS = [
  { label: "Premium Gold", sub: "Zari, stones, regal", to: "/shop?tag=premium" },
  { label: "Janmashtami",  sub: "Festive limited",     to: "/shop?tag=janmashtami" },
  { label: "Daily Wear",   sub: "Soft & comfy",        to: "/shop?tag=daily" },
];

export default function ShopHub() {
  const [params, setParams] = useSearchParams();

  // Title + anchor scroll
  useEffect(() => {
    const t = buildTitle(params);
    document.title = t ? `${t} · Gopal Glow` : "Shop · Gopal Glow";

    const anchor = params.get("size") || params.get("info");
    if (anchor) {
      const id = anchor === "guide" ? "size-guide" : "shipping-info";
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [params]);

  const active = {
    q: (params.get("q") || "").trim(),
    c: params.get("c") || "",
    tag: params.get("tag") || "",
  };

  // ✅ products.js uses "name" (not "title"); filters handle both
  const listing = useMemo(() => applyFilters(allProducts || [], active), [active, allProducts]);

  const clearAll = () => setParams({});

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <header className="mb-4">
        <h1 className="text-2xl sm:text-3xl font-semibold" style={{ color: BRAND.text }}>
          {buildTitle(params) || "Shop All"}
        </h1>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          {active.c && <Chip label={`Category: ${active.c}`} onClear={() => removeParam(params, setParams, "c")} />}
          {active.tag && <Chip label={`Tag: ${active.tag}`} onClear={() => removeParam(params, setParams, "tag")} />}
          {active.q && <Chip label={`Search: ${active.q}`} onClear={() => removeParam(params, setParams, "q")} />}
          {(active.c || active.tag || active.q) && (
            <button onClick={clearAll} className="text-xs underline" style={{ color: BRAND.sub }}>
              Clear all
            </button>
          )}
        </div>
      </header>

      {/* Layout */}
      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        {/* LEFT: Filters/links */}
        <aside>
          <Panel title="Quick Links">
            <div className="grid grid-cols-2 gap-2">
              {QUICK.map((q) => (
                <SmartLink key={q.to} to={q.to}>{q.label}</SmartLink>
              ))}
            </div>
          </Panel>

          <Panel title="Collections">
            <div className="space-y-1">
              {TAG_ROWS.map((row) => (
                <RowLink key={row.to} to={row.to} label={row.label} sub={row.sub} />
              ))}
            </div>
          </Panel>

          <Panel title="Search">
            <SearchBox
              initial={active.q}
              onSubmit={(term) => {
                const p = new URLSearchParams(params);
                if (term) p.set("q", term); else p.delete("q");
                setParams(p, { replace: true });
              }}
            />
          </Panel>

          <InfoCards />
        </aside>

        {/* RIGHT: Products */}
        <section>
          {listing.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {listing.map((p) => (
                <ProductCard
                  key={p.id || p._id || p.slug}
                  // If your ProductCard expects certain props, adapt here:
                  product={{
                    ...p,
                    title: p.title || p.name,     // normalize for cards that read title
                    images: p.images || [p.image] // normalize single image to array
                  }}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/* ---------- UI ---------- */
function Panel({ title, children }) {
  return (
    <div
      className="rounded-2xl p-4 mb-4"
      style={{
        border: `1px solid ${BRAND.border}`,
        background: "linear-gradient(180deg,#fafafa,#ffffff)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.6), 0 1px 2px rgba(0,0,0,.04)",
      }}
    >
      <div className="text-sm font-semibold mb-3" style={{ color: BRAND.text }}>{title}</div>
      {children}
    </div>
  );
}

function SmartLink({ to, children }) {
  return (
    <Link
      to={to}
      className="block rounded-xl px-3 py-2 text-sm hover:bg-gray-50 focus:outline-none focus:ring"
      style={{ border: `1px solid ${BRAND.border}`, backgroundColor: "#fafafa", color: BRAND.text }}
    >
      {children}
    </Link>
  );
}

function RowLink({ to, label, sub }) {
  return (
    <Link
      to={to}
      className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-gray-50 focus:outline-none focus:ring"
      style={{ border: `1px solid ${BRAND.border}` }}
    >
      <div className="text-sm" style={{ color: BRAND.text }}>{label}</div>
      <div className="text-xs" style={{ color: BRAND.sub }}>{sub}</div>
    </Link>
  );
}

function Chip({ label, onClear }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs"
      style={{ borderColor: BRAND.border, color: BRAND.text, backgroundColor: "#fff" }}
    >
      {label}
      <button onClick={onClear} className="rounded-full border px-1 leading-none" aria-label="Remove filter">
        ×
      </button>
    </span>
  );
}

function SearchBox({ initial = "", onSubmit }) {
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit(new FormData(e.currentTarget).get("q")?.toString().trim() || ""); }}
      className="flex items-center gap-2"
    >
      <input
        name="q"
        defaultValue={initial}
        placeholder="Search dress, mukut…"
        className="w-full rounded-lg px-3 py-2 text-sm outline-none"
        style={{ border: `1px solid ${BRAND.border}`, color: BRAND.text }}
      />
      <button
        className="rounded-lg text-sm font-semibold px-3 py-2"
        style={{ color: "white", backgroundImage: `linear-gradient(135deg, ${BRAND.from}, ${BRAND.to})` }}
      >
        Go
      </button>
    </form>
  );
}

function InfoCards() {
  return (
    <div className="space-y-3">
      <a id="size-guide" className="block rounded-xl p-3" style={{ border: `1px solid ${BRAND.border}`, backgroundColor: "#fff" }}>
        <div className="text-sm font-semibold" style={{ color: BRAND.text }}>Size Guide</div>
        <p className="text-xs mt-1" style={{ color: BRAND.sub }}>
          Laddu Gopal sizes 0–7 ke liye recommended measurements — dress length, waist tie, mukut width etc.
        </p>
      </a>
      <a id="shipping-info" className="block rounded-xl p-3" style={{ border: `1px solid ${BRAND.border}`, backgroundColor: "#fff" }}>
        <div className="text-sm font-semibold" style={{ color: BRAND.text }}>Shipping & Returns</div>
        <p className="text-xs mt-1" style={{ color: BRAND.sub }}>
          Pan-India shipping, prepaid/COD policy, 7-day easy exchange (unused items) — full details yahan.
        </p>
      </a>
    </div>
  );
}

function EmptyState() {
  return (
    <div
      className="rounded-2xl p-8 text-center"
      style={{ border: `1px solid ${BRAND.border}`, backgroundColor: "#fff" }}
    >
      <div className="text-lg font-semibold" style={{ color: BRAND.text }}>No products found</div>
      <p className="text-sm mt-1" style={{ color: BRAND.sub }}>
        Filters ko thoda change karke try karo — ya “Shop All” dekh lo.
      </p>
      <Link
        to="/shop"
        className="inline-block mt-4 rounded-lg px-4 py-2 text-sm font-semibold"
        style={{ color: "white", backgroundImage: `linear-gradient(135deg, ${BRAND.from}, ${BRAND.to})` }}
      >
        Clear Filters
      </Link>
    </div>
  );
}

/* ---------- helpers ---------- */
function buildTitle(params) {
  const c = params.get("c");
  const t = params.get("tag");
  const q = params.get("q");
  if (q) return `Search: ${q}`;
  if (c) return c;
  if (t === "new") return "New Arrivals";
  if (t) return `${cap(t)} Collection`;
  return "";
}

function cap(s = "") { return s.slice(0,1).toUpperCase() + s.slice(1); }

function removeParam(params, setParams, key) {
  const p = new URLSearchParams(params);
  p.delete(key);
  setParams(p, { replace: true });
}

/** Core filtering — adapt fields as per your product schema
 * Expected product fields used:
 * - name / title
 * - category (e.g. "Dresses", "Jewelry", "Sets")
 * - tags (array or comma string; e.g. ["premium","janmashtami"])
 */
function applyFilters(list, { q, c, tag }) {
  const Q = (s="") => s.toLowerCase();
  return (list || []).filter((p) => {
    const name = Q(p.title || p.name || "");
    const cats = Q(p.category || "");
    const tags = Array.isArray(p.tags)
      ? p.tags.map(Q)
      : Q(p.tags || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

    let ok = true;
    if (q) ok = ok && (name.includes(Q(q)) || tags.some((t) => t.includes(Q(q))));
    if (c) ok = ok && cats === Q(c);
    if (tag) {
      if (tag === "new") ok = ok && (tags.includes("new") || tags.includes("latest") || tags.includes("2025"));
      else ok = ok && tags.includes(Q(tag));
    }
    return ok;
  });
}
