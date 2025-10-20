import { useEffect, useMemo, useRef, useState } from "react";
import { Heart, ShoppingCart, Star, Sparkles, Filter, X } from "lucide-react";

/** — Brand (matches your header) — */
const BRAND = {
  paper: "#fffdfa",
  border: "#e5e7eb",
  text: "#0f172a",
  subtext: "#6b7280",
  peacockFrom: "#0ea5e9",
  peacockTo: "#22c55e",
  gold: "#f59e0b",
};
const CART_KEY = "gg_cart_count";
const WL_KEY = "gg_wishlist";

/** — Demo data (swap with API) — */
const NEW_ITEMS = [
  { id: 1001, title: "Mor Pankh Zari Silk Dress", cat: "Dresses", price: 1299, mrp: 1699, rating: 4.7, img: "https://picsum.photos/seed/gg-new-1/800/800" },
  { id: 1002, title: "Kanha Haar • Polki Gold",  cat: "Jewelry",  price: 899,  mrp: 1199, rating: 4.5, img: "https://picsum.photos/seed/gg-new-2/800/800" },
  { id: 1003, title: "Mukut Premium • Kundan",    cat: "Jewelry",  price: 749,  mrp: 999,  rating: 4.8, img: "https://picsum.photos/seed/gg-new-3/800/800" },
  { id: 1004, title: "Bansuri Gold • Floral",      cat: "Sets",     price: 599,  mrp: 799,  rating: 4.4, img: "https://picsum.photos/seed/gg-new-4/800/800" },
  { id: 1005, title: "Velvet Dress • Emerald",     cat: "Dresses",  price: 1399, mrp: 1799, rating: 4.9, img: "https://picsum.photos/seed/gg-new-5/800/800" },
  { id: 1006, title: "Stone Haar • Ruby Shine",    cat: "Jewelry",  price: 999,  mrp: 1399, rating: 4.6, img: "https://picsum.photos/seed/gg-new-6/800/800" },
];

/** — Utils — */
const inr = (n) => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
const getCartCount = () => Math.max(0, parseInt(localStorage.getItem(CART_KEY)||"0",10));
const setCartCount = (n) => { localStorage.setItem(CART_KEY,String(n)); window.dispatchEvent(new StorageEvent("storage",{key:CART_KEY,newValue:String(n)})); };
const loadWl = () => { try{const r=localStorage.getItem(WL_KEY); const a=r?JSON.parse(r):[]; return new Set(Array.isArray(a)?a:[]);}catch{return new Set();} };
const saveWl = (s) => { localStorage.setItem(WL_KEY, JSON.stringify([...s])); window.dispatchEvent(new StorageEvent("storage",{key:WL_KEY})); };

/** — Decorative (subtle) — */
const Paisley = ({ className="", opacity=0.12 }) => (
  <svg className={className} viewBox="0 0 200 200" aria-hidden>
    <defs>
      <linearGradient id="ggPaisley" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor={BRAND.peacockFrom} />
        <stop offset="1" stopColor={BRAND.peacockTo} />
      </linearGradient>
    </defs>
    <path d="M100,15c-30,0-60,22-60,60s30,70,70,70s45-20,45-45s-15-45-45-45c-20,0-35,10-35,27s12,25,25,25s18-7,18-17
             c0-8-6-14-14-14c-6,0-10,3-12,6"
      fill="none" stroke="url(#ggPaisley)" strokeWidth="6" opacity={opacity}/>
  </svg>
);

/** — Quick View (minimal, only kaam ka) — */
function QuickView({ open, onClose, product, wished, onToggleWl, onAddCart }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.querySelector("button, [href], input, select")?.focus?.();
    return () => { document.body.style.overflow = prev || ""; };
  }, [open]);

  if (!open || !product) return null;
  const off = Math.max(0, Math.round(((product.mrp - product.price)/product.mrp)*100));

  return (
    <div className="fixed inset-0 z-[80]">
      <div className="absolute inset-0 bg-black/50" onClick={onClose}/>
      <div ref={ref}
        className="absolute left-1/2 top-10 -translate-x-1/2 w-[92vw] max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        style={{ border:`1px solid ${BRAND.border}` }} role="dialog" aria-modal="true" aria-label="Quick view">
        <div className="relative grid md:grid-cols-2">
          <div className="relative">
            <img src={product.img} alt={product.title} className="w-full h-full object-cover aspect-square"/>
            <div className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white shadow"
              style={{ backgroundImage:`linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>
              New
            </div>
          </div>
          <div className="p-5 bg-[#fffefa] relative">
            <Paisley className="absolute -right-6 -top-6 w-40 h-40" opacity={0.07}/>
            <button onClick={onClose} className="absolute right-3 top-3 h-9 w-9 grid place-items-center rounded-full bg-white border"
              style={{ borderColor: BRAND.border }} aria-label="Close"><X size={18}/></button>

            <h3 className="text-xl font-semibold pr-10">{product.title}</h3>
            <div className="mt-1 flex items-center gap-2 text-sm" style={{ color: BRAND.subtext }}>
              <Star size={14}/> {product.rating.toFixed(1)} • {product.cat}
            </div>

            <div className="mt-3 flex items-end gap-2">
              <div className="text-2xl font-bold">{inr(product.price)}</div>
              <div className="text-sm line-through" style={{ color: BRAND.subtext }}>{inr(product.mrp)}</div>
              {!!off && <span className="text-[11px] font-semibold rounded px-1.5 py-0.5"
                style={{ color:"#065f46", background:"#ecfdf5", border:"1px solid #a7f3d0" }}>{off}% OFF</span>}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button onClick={()=>onToggleWl(product.id)}
                className="rounded-lg border px-3 py-2 text-sm bg-white"
                style={{ borderColor: BRAND.border, color: BRAND.text }}>
                <Heart size={16} className={wished ? "fill-red-500 text-red-500" : ""}/> {wished ? "Saved" : "Wishlist"}
              </button>
              <button onClick={()=>{ onAddCart(product.id); onClose(); }}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-white"
                style={{ backgroundImage:`linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>
                <ShoppingCart size={16}/> Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** — Page (simplified controls only) — */
export default function NewArrivals() {
  const [loading, setLoading] = useState(true);
  const [items, setItems]   = useState([]);
  const [wl, setWl]         = useState(()=>loadWl());
  const [cat, setCat]       = useState("All");
  const [maxPrice, setMaxPrice] = useState(2500);
  const [sort, setSort]     = useState("new");
  const [showFilters, setShowFilters] = useState(false);
  const [qv, setQv]         = useState(null);

  useEffect(()=>{ const t=setTimeout(()=>{ setItems(NEW_ITEMS); setLoading(false); }, 450); return ()=>clearTimeout(t); }, []);
  const cats = useMemo(()=>["All", ...Array.from(new Set(NEW_ITEMS.map(x=>x.cat)))], []);

  const filtered = useMemo(()=>{
    let arr = items.filter(x => (cat==="All" ? true : x.cat===cat));
    arr = arr.filter(x => x.price <= maxPrice);
    if (sort==="price_low")  arr = arr.slice().sort((a,b)=>a.price-b.price);
    if (sort==="price_high") arr = arr.slice().sort((a,b)=>b.price-a.price);
    if (sort==="rating")     arr = arr.slice().sort((a,b)=>b.rating-a.rating);
    return arr;
  }, [items, cat, maxPrice, sort]);

  const toggleWl = (id)=>{ const n=new Set(wl); n.has(id)?n.delete(id):n.add(id); setWl(n); saveWl(n); };
  const addToCart = ()=>{ setCartCount(getCartCount()+1); };

  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative overflow-hidden"
        style={{ background:`linear-gradient(135deg, ${BRAND.peacockFrom}10, ${BRAND.peacockTo}14), ${BRAND.paper}`,
                 borderBottom:`1px solid ${BRAND.border}` }}>
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8 md:py-10 relative">
          <Paisley className="absolute -left-10 -top-12 w-52 h-52"/>
          <Paisley className="absolute -right-8 -bottom-10 w-56 h-56"/>
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs bg-white/70 backdrop-blur"
               style={{ borderColor: BRAND.border }}>
            <Sparkles size={14}/> नए आगमन • New Arrivals
          </div>
          <h1 className="mt-3 text-2xl md:text-3xl font-semibold text-slate-900">
            Fresh drops • premium finish
          </h1>
          <p className="mt-1 text-slate-600 text-sm md:text-base">Zari • Kundan • Mor-pankh accents</p>
        </div>

        {/* Sticky controls: only Filters + Sort */}
        <div className="sticky top-16 z-[5] border-t border-b bg-white/95 backdrop-blur"
             style={{ borderColor: BRAND.border }}>
          <div className="max-w-7xl mx-auto px-4 lg:px-6 h-12 flex items-center justify-between">
            <button onClick={()=>setShowFilters(true)} className="inline-flex items-center gap-2 text-sm"
                    style={{ color: BRAND.text }}>
              <Filter size={16}/> Filters
            </button>
            <div className="flex items-center gap-2">
              <label className="text-xs" style={{ color: BRAND.subtext }}>Sort</label>
              <select value={sort} onChange={(e)=>setSort(e.target.value)}
                      className="h-8 rounded-lg border px-2 text-sm bg-white"
                      style={{ borderColor: BRAND.border, color: BRAND.text }}>
                <option value="new">Newest</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-6 grid lg:grid-cols-[260px_1fr] gap-6">
        {/* Desktop filter panel (only Category + Max Price) */}
        <aside className="hidden lg:block">
          <FilterPanel cats={cats} cat={cat} setCat={setCat} maxPrice={maxPrice} setMaxPrice={setMaxPrice}/>
        </aside>

        {/* Grid */}
        <div>
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({length:8}).map((_,i)=><SkeletonCard key={i}/>)}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map(p=>(
                  <ProductCard key={p.id} p={p}
                    wished={wl.has(p.id)}
                    onToggleWl={toggleWl}
                    onAddCart={()=>addToCart(p.id)}
                    onQuick={()=>setQv(p)}
                  />
                ))}
              </div>
              {!loading && filtered.length===0 && (
                <div className="text-center py-16">
                  <div className="text-lg font-medium">No items match your filters.</div>
                  <div className="text-sm mt-1" style={{ color: BRAND.subtext }}>Try a different category or price.</div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Mobile Filters Drawer (same minimal controls) */}
      {showFilters && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={()=>setShowFilters(false)}/>
          <div className="absolute right-0 top-0 h-full w-[88vw] max-w-sm bg-white shadow-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="font-semibold">Filters</div>
              <button onClick={()=>setShowFilters(false)}
                className="h-9 w-9 grid place-items-center rounded-lg border"
                style={{ borderColor: BRAND.border }} aria-label="Close"><X size={18}/></button>
            </div>
            <FilterPanel cats={cats} cat={cat} setCat={setCat} maxPrice={maxPrice} setMaxPrice={setMaxPrice}/>
            <button onClick={()=>setShowFilters(false)}
              className="mt-3 w-full rounded-lg py-2 font-semibold text-white"
              style={{ backgroundImage:`linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>
              Apply
            </button>
          </div>
        </div>
      )}

      {/* Quick View (minimal) */}
      <QuickView open={!!qv} onClose={()=>setQv(null)} product={qv}
                 wished={qv ? wl.has(qv.id) : false}
                 onToggleWl={toggleWl} onAddCart={()=>addToCart(qv?.id)}/>
    </div>
  );
}

/** — Filter Panel: ONLY Category + Max Price — */
function FilterPanel({ cats, cat, setCat, maxPrice, setMaxPrice }) {
  return (
    <div className="rounded-2xl p-4 space-y-4 bg-white" style={{ border:`1px solid ${BRAND.border}` }}>
      <div>
        <div className="text-sm font-semibold mb-2">Category • श्रेणी</div>
        <div className="flex flex-wrap gap-2">
          {cats.map(c=>(
            <button key={c} onClick={()=>setCat(c)}
              className="rounded-full px-3 py-1.5 text-sm transition-all"
              style={{
                border:`1px solid ${BRAND.border}`,
                background: c===cat ? `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)` : "#fafafa",
                color: BRAND.text
              }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="text-sm font-semibold mb-2">Max Price • अधिकतम मूल्य</div>
        <div className="flex items-center gap-3">
          <span className="text-xs" style={{ color: BRAND.subtext }}>₹</span>
          <input type="range" min={300} max={3000} step={50} value={maxPrice}
                 onChange={(e)=>setMaxPrice(parseInt(e.target.value,10))}
                 className="w-full"/>
          <div className="text-sm font-medium">{maxPrice}</div>
        </div>
      </div>
    </div>
  );
}

/** — Card (premium but clean) — */
function ProductCard({ p, wished, onToggleWl, onAddCart, onQuick }) {
  const off = Math.max(0, Math.round(((p.mrp - p.price)/p.mrp)*100));
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white"
      style={{ border:`1px solid ${BRAND.border}`, boxShadow:"0 1px 2px rgba(0,0,0,.05)" }}>
      <div className="absolute inset-x-0 top-0 h-1"
           style={{ backgroundImage:`linear-gradient(90deg, ${BRAND.peacockFrom}, ${BRAND.gold}, ${BRAND.peacockTo})` }}/>
      <div className="relative">
        <img src={p.img} alt={p.title} className="aspect-square w-full object-cover"/>
        <div className="absolute left-2 top-2 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white shadow"
             style={{ backgroundImage:`linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>New</div>
        <button onClick={()=>onToggleWl(p.id)} aria-label="Toggle wishlist"
          className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-white/90 backdrop-blur border"
          style={{ borderColor: BRAND.border }}>
          <Heart size={18} className={wished ? "fill-red-500 text-red-500" : ""}/>
        </button>
        <button onClick={onQuick}
          className="absolute left-1/2 -translate-x-1/2 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity rounded-full px-4 py-1.5 text-sm font-semibold text-white"
          style={{ backgroundImage:`linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>Quick View</button>
      </div>

      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold leading-snug">{p.title}</h3>
          <div className="shrink-0 flex items-center gap-1 text-xs" style={{ color: BRAND.subtext }}>
            <Star size={14}/> {p.rating.toFixed(1)}
          </div>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <div className="text-base font-bold">{inr(p.price)}</div>
          <div className="text-xs line-through" style={{ color: BRAND.subtext }}>{inr(p.mrp)}</div>
          {!!off && <span className="text-[11px] font-semibold rounded px-1.5 py-0.5"
            style={{ color:"#065f46", background:"#ecfdf5", border:"1px solid #a7f3d0" }}>{off}% OFF</span>}
        </div>
        <div className="mt-2 flex items-center justify-end">
          <button onClick={onAddCart}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold text-white"
            style={{ backgroundImage:`linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
                     boxShadow:"0 6px 18px rgba(0,0,0,.08)" }}>
            <ShoppingCart size={16}/> Add
          </button>
        </div>
      </div>
    </article>
  );
}

/** — Skeleton — */
function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl bg-white"
         style={{ border:`1px solid ${BRAND.border}` }}>
      <div className="aspect-square w-full bg-gray-100"/>
      <div className="p-3 space-y-2">
        <div className="h-3 w-3/4 bg-gray-100 rounded"/>
        <div className="h-3 w-1/2 bg-gray-100 rounded"/>
        <div className="h-8 w-full bg-gray-100 rounded"/>
      </div>
    </div>
  );
}
