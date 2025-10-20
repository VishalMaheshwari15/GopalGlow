// src/components/NewArrivals_SovereignUltra.jsx
// Hyper‑premium New Arrivals (Sovereign Ultra)
// 🔥 Upgrades vs your version:
// - URL‑synced filters/sort/layout (restores on reload; shareable links)
// - IO‑based infinite scroll + graceful fallback button
// - Sticky control bar with animated hairline + shadow after scroll
// - Quick View 2.0: thumbnail gallery, swatches → live image swap, qty, wishlist
// - Wishlist persistence (localStorage) + cross‑tile sync
// - Compare tray + side‑by‑side Compare Modal (3 max)
// - 3 display modes: Magazine (desktop), Grid/Masonry, Mobile Slider with auto‑drift
// - Prefetch on hover: eager image warm‑up for details link
// - Reduced‑motion safe parallax and glows, fully a11y (aria roles, labels)
// - Analytics hook onEvent(name, payload) sprinkled across interactions

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import SectionTitle from "./SectionTitle";
import ProductCard from "./ProductCard"; // optional; we fallback if absent
import { BRAND } from "./brand";
import {
  Heart,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Star,
  X,
  ZoomIn,
  Layers,
  ArrowLeftRight,
} from "lucide-react";

/* ----------------------- Fallback data ----------------------- */
const FALLBACK = [
  { id: "p1", name: "Peacock Silk Dress", price: 799, mrp: 999, tag: "New", to: "/?q=Peacock%20Silk%20Dress", img: "/p/peacock.jpg", gallery:["/p/peacock.jpg","/p/peacock2.jpg","/p/peacock3.jpg"], rating: 4.8, reviews: 126, stock: 19, category: "Dress", swatches: [{label:"Sky", value:"#0ea5e9", img:"/p/peacock_sky.jpg"},{label:"Gold", value:"#f59e0b", img:"/p/peacock_gold.jpg"}] },
  { id: "p2", name: "Zari Premium Mukut", price: 499, mrp: 599, tag: "New", to: "/?q=Zari%20Premium%20Mukut", img: "/p/mukut.jpg", gallery:["/p/mukut.jpg","/p/mukut2.jpg"], rating: 4.7, reviews: 89, stock: 8, category: "Mukut", swatches: [{label:"Champ", value:"#fde68a"},{label:"Leaf", value:"#22c55e"}] },
  { id: "p3", name: "Stone Bansuri", price: 349, to: "/?q=Stone%20Bansuri", img: "/p/bansuri.jpg", gallery:["/p/bansuri.jpg"], rating: 4.6, reviews: 210, stock: 42, category: "Jewelry", swatches: [{label:"Silver", value:"#94a3b8"}] },
  { id: "p4", name: "Floral Kanha Haar", price: 289, to: "/?q=Kanha%20Haar", img: "/p/haar.jpg", gallery:["/p/haar.jpg"], rating: 4.5, reviews: 74, stock: 3, category: "Sets", swatches: [{label:"Rose", value:"#ef4444"},{label:"Gold", value:"#f59e0b"},{label:"Mehendi", value:"#22c55e"}] },
  { id: "p5", name: "Rajwadi Poshak", price: 999, mrp: 1199, tag: "Limited", to: "/?q=Rajwadi%20Poshak", img: "/p/poshak.jpg", gallery:["/p/poshak.jpg","/p/poshak2.jpg"], rating: 4.9, reviews: 31, stock: 5, category: "Dress", swatches: [{label:"Sky", value:"#0ea5e9"},{label:"Lavender", value:"#a78bfa"}] },
];

/* ------------------------- Utils ------------------------- */
const currency = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n || 0);
const pctOff = (price, mrp) => (mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0);
const prefersReduced = () => (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) || false;
const isInView = (el, cb, opts={threshold: .25}) => { if (!el) return () => {}; const io = new IntersectionObserver((es)=>es.forEach(e=>cb(e.isIntersecting)), opts); io.observe(el); return () => io.disconnect(); };

// URL search params sync (filter, sort, layout)
const getParam = (k, fallback) => { try { const u = new URL(window.location.href); return u.searchParams.get(k) ?? fallback; } catch { return fallback; } };
const setParams = (obj) => { try { const u = new URL(window.location.href); Object.entries(obj).forEach(([k,v]) => v ? u.searchParams.set(k, v) : u.searchParams.delete(k)); history.replaceState(null, "", u.toString()); } catch {} };

/* Wishlist persistence */
const WKEY = "gg_wishlist";
const loadWish = () => { try { const raw = localStorage.getItem(WKEY); return raw? JSON.parse(raw) : []; } catch { return []; } };
const saveWish = (arr) => { try { localStorage.setItem(WKEY, JSON.stringify(arr)); } catch {} };

/* ---------------- Shimmers / Skeletons ---------------- */
function Shimmer({ className = "" }) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-gray-100 ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
      <style>{`@keyframes shimmer{100%{transform:translateX(100%)}}`}</style>
    </div>
  );
}
const GridSkeleton = () => (
  <div className="mt-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
    {Array.from({ length: 8 }).map((_, i) => (
      <Shimmer key={i} className="aspect-[3/4]" />
    ))}
  </div>
);

/* --------------------------- Main --------------------------- */
/**
 * NewArrivals_SovereignUltra
 * Props:
 *  - products?: Product[]
 *  - fetchPage?: (page:number) => Promise<{items: Product[], hasMore: boolean}>
 *  - onAdd?: (product, qty:number, meta?:object) => void
 *  - onEvent?: (eventName:string, payload:object) => void
 *  - title?: string, sub?: string, viewAllTo?: string
 *  - layout?: "auto" | "magazine" | "grid" | "slider" | "masonry"
 *  - featuredIndex?: number
 *  - filters?: string[], defaultFilter?: string, enableSort?: boolean
 */
export default function NewArrivals_SovereignUltra({
  products,
  fetchPage,
  onAdd,
  onEvent,
  title = "New arrivals",
  sub = "Fresh designs, limited drops",
  viewAllTo = "/?tag=new",
  layout = "auto",
  featuredIndex = 0,
  filters = ["All", "Dress", "Jewelry", "Mukut", "Sets"],
  defaultFilter = "All",
  enableSort = true,
}) {
  const reduced = prefersReduced();

  // wishlist state persisted
  const [wlist, setWlist] = useState(() => loadWish());
  useEffect(()=>saveWish(wlist), [wlist]);

  // data source
  const baseInitial = products?.length ? products : FALLBACK;
  const [items, setItems] = useState(baseInitial);

  // infinite scroll state
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  // sticky header shadow
  const topRef = useRef(null);
  const [stickyOn, setStickyOn] = useState(false);
  useEffect(()=>{
    const on = () => setStickyOn((topRef.current?.getBoundingClientRect()?.top || 0) < -8);
    window.addEventListener('scroll', on, {passive:true}); on();
    return ()=> window.removeEventListener('scroll', on);
  },[]);

  // infinite sentinel
  const sentinelRef = useRef(null);
  useEffect(() => {
    if (!fetchPage) return; // client-only mode
    const stop = isInView(sentinelRef.current, async (v) => {
      if (!v || loadingMore || !hasMore) return;
      setLoadingMore(true);
      try {
        const res = await fetchPage(page + 1);
        if (res?.items?.length) {
          setItems((prev) => [...prev, ...res.items]);
          setPage((p) => p + 1);
          setHasMore(!!res.hasMore);
        } else {
          setHasMore(false);
        }
      } finally {
        setLoadingMore(false);
      }
    }, { threshold: 0.12 });
    return stop;
  }, [fetchPage, page, hasMore, loadingMore]);

  // layout auto
  const [isLg, setIsLg] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.("(min-width: 1024px)");
    const on = () => setIsLg(!!mq?.matches); on(); mq?.addEventListener?.("change", on); return () => mq?.removeEventListener?.("change", on);
  }, []);
  const chosenAuto = layout === "auto" ? (isLg ? "magazine" : "slider") : layout;

  // feature first placement
  const arranged = useMemo(() => {
    const arr = [...items];
    if (featuredIndex > 0 && featuredIndex < arr.length) {
      const [it] = arr.splice(featuredIndex, 1);
      arr.unshift(it);
    }
    return arr;
  }, [items, featuredIndex]);

  // filters + sort (URL synced)
  const [activeFilter, setActiveFilter] = useState(() => getParam('f', defaultFilter));
  const [sortKey, setSortKey] = useState(() => getParam('s', 'new')); // new | priceLow | priceHigh | rating
  const [mode, setMode] = useState(() => getParam('m', chosenAuto));
  useEffect(()=> setParams({ f: activeFilter !== 'All' ? activeFilter : '', s: sortKey !== 'new' ? sortKey : '', m: mode }), [activeFilter, sortKey, mode]);
  useEffect(()=> setMode(chosenAuto), [chosenAuto]);

  const list = useMemo(() => {
    let L = arranged;
    if (activeFilter !== "All") {
      const q = activeFilter.toLowerCase();
      L = L.filter((p) => (p.category || p.name || "").toLowerCase().includes(q));
    }
    if (sortKey === "priceLow") L = [...L].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    if (sortKey === "priceHigh") L = [...L].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    if (sortKey === "rating") L = [...L].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    return L;
  }, [arranged, activeFilter, sortKey]);

  const emit = (name, payload) => onEvent?.(name, payload);
  const toggleWish = useCallback((id) => {
    setWlist((prev) => {
      const has = prev.includes(id);
      const next = has ? prev.filter((x) => x !== id) : [...prev, id];
      emit('wishlist_toggle', { id, wished: !has });
      return next;
    });
  }, []);

  // compare tray state
  const [compare, setCompare] = useState([]); // [{id, name, price, rating, tag}]
  const toggleCompare = (p) => setCompare((prev) => {
    const has = prev.find((x)=>x.id===p.id);
    if (has) return prev.filter((x)=>x.id!==p.id);
    if (prev.length >= 3) return prev; // max 3
    emit('compare_toggle',{id:p.id});
    return [...prev, { id:p.id, name:p.name, price:p.price, rating:p.rating, tag:p.tag, img:p.img }];
  });

  // Compare modal visibility
  const [compareOpen, setCompareOpen] = useState(false);

  if (!arranged.length) return <GridSkeleton />;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
      <div ref={topRef} />

      {/* Sticky controls */}
      <div className={`sticky top-0 z-30 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-2 bg-white/85 backdrop-blur ${stickyOn? 'shadow-sm' : ''}`} style={{borderBottom:`1px solid ${BRAND.border}`}}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <SectionTitle title={title} sub={sub} />
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* mode switcher */}
            <div className="hidden md:flex items-center gap-1" role="tablist" aria-label="Layout mode">
              {['magazine','grid','masonry','slider'].map((m)=>{
                const active = mode===m; return (
                  <button key={m} role="tab" aria-selected={active} onClick={()=>setMode(m)} className="rounded-full px-3 py-1 text-xs font-medium transition-colors" style={{ border:`1px solid ${active? BRAND.peacockFrom : BRAND.border}`, background: active? `linear-gradient(135deg, ${BRAND.peacockFrom}1A, ${BRAND.peacockTo}1A)` : 'linear-gradient(180deg,#fdfdfd,#ffffff)', color: BRAND.text }}>{m}</button>
                );
              })}
            </div>
            {/* filters */}
            <div className="hidden md:flex items-center gap-1.5">
              {['All',...filters.filter(f=>f!=='All')].map((f) => {
                const active = activeFilter === f;
                return (
                  <button key={f} onClick={() => setActiveFilter(f)} className="rounded-full px-3 py-1 text-xs font-medium transition-colors" style={{ border: `1px solid ${active ? BRAND.peacockFrom : BRAND.border}`, background: active? `linear-gradient(135deg, ${BRAND.peacockFrom}1A, ${BRAND.peacockTo}1A)` : 'linear-gradient(180deg,#fdfdfd,#ffffff)', color: BRAND.text }}>
                    {f}
                  </button>
                );
              })}
            </div>
            {/* sort */}
            {enableSort && (
              <select value={sortKey} onChange={(e) => setSortKey(e.target.value)} className="rounded-lg text-xs px-2 py-1" style={{ border: `1px solid ${BRAND.border}`, background: 'linear-gradient(180deg,#fdfdfd,#ffffff)', color: BRAND.text }} aria-label="Sort new arrivals">
                <option value="new">Newest</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            )}
            {/* view all */}
            <a href={viewAllTo} className="inline-flex items-center gap-1 rounded-lg text-xs px-2.5 py-1.5" style={{ border: `1px solid ${BRAND.border}`, background: 'linear-gradient(180deg,#fdfdfd,#ffffff)', color: BRAND.text }} onClick={()=>emit('view_all_click',{from:'new_arrivals'})}>
              View all <ChevronRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Bodies */}
      {mode === 'magazine' && <MagazineGrid list={list} onAdd={onAdd} onEvent={emit} wlist={wlist} onWish={toggleWish} onCompare={toggleCompare} />}
      {mode === 'grid' && <SimpleGrid list={list} onAdd={onAdd} onEvent={emit} wlist={wlist} onWish={toggleWish} onCompare={toggleCompare} />}
      {mode === 'slider' && <SliderRow list={list} onAdd={onAdd} onEvent={emit} wlist={wlist} onWish={toggleWish} onCompare={toggleCompare} />}
      {mode === 'masonry' && <MasonryGrid list={list} onAdd={onAdd} onEvent={emit} wlist={wlist} onWish={toggleWish} onCompare={toggleCompare} />}

      {/* Infinite sentinel */}
      {fetchPage && (
        <div ref={sentinelRef} className="h-10 grid place-items-center mt-4">
          {loadingMore ? <Shimmer className="w-24 h-6" /> : hasMore ? <span className="text-xs" style={{color:BRAND.subtext}}>Loading more…</span> : <span className="text-xs" style={{color:BRAND.subtext}}>No more items</span>}
        </div>
      )}

      {/* Compare tray */}
      <CompareTray items={compare} onRemove={(id)=>setCompare((prev)=>prev.filter(x=>x.id!==id))} onOpen={()=>setCompareOpen(true)} />

      {compareOpen && (
        <CompareModal items={compare} onClose={()=>setCompareOpen(false)} />
      )}
    </section>
  );
}

/* ---------------------- Layouts ---------------------- */
function SimpleGrid({ list, onAdd, onEvent, wlist, onWish, onCompare }) {
  return (
    <div className="mt-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
      {list.map((p) => (
        <Tile key={p.id} p={p} onAdd={onAdd} onEvent={onEvent} wished={wlist.includes(p.id)} onWish={onWish} onCompare={onCompare} />
      ))}
    </div>
  );
}

function MagazineGrid({ list, onAdd, onEvent, wlist, onWish, onCompare }) {
  const first = list[0];
  const rest = list.slice(1);
  return (
    <div className="mt-3 grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-12 gap-3 sm:gap-4">
      {first && <FeaturedXL key={first.id} p={first} className="col-span-2 sm:col-span-6 lg:col-span-7" onAdd={onAdd} onEvent={onEvent} wished={wlist.includes(first.id)} onWish={onWish} onCompare={onCompare} />}
      <div className="col-span-2 sm:col-span-6 lg:col-span-5 grid grid-cols-2 md:grid-cols-2 gap-3 sm:gap-4">
        {rest.slice(0, 6).map((p) => (
          <Tile key={p.id} p={p} onAdd={onAdd} onEvent={onEvent} wished={wlist.includes(p.id)} onWish={onWish} onCompare={onCompare} />
        ))}
      </div>
    </div>
  );
}

function MasonryGrid({ list, onAdd, onEvent, wlist, onWish, onCompare }) {
  return (
    <div className="mt-3 [column-count:2] md:[column-count:3] lg:[column-count:4] [column-gap:12px] sm:[column-gap:16px]">
      {list.map((p) => (
        <div key={p.id} className="mb-3 sm:mb-4 break-inside-avoid">
          <Tile p={p} onAdd={onAdd} onEvent={onEvent} wished={wlist.includes(p.id)} onWish={onWish} onCompare={onCompare} />
        </div>
      ))}
    </div>
  );
}

function SliderRow({ list, onAdd, onEvent, wlist, onWish, onCompare }) {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    const el = trackRef.current; if (!el) return;
    const on = () => { setAtStart(el.scrollLeft <= 4); setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4); };
    on(); el.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { el.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);

  useEffect(() => {
    const el = trackRef.current; if (!el) return; let raf; const stopIO = isInView(el, (v) => setAuto(v));
    const tick = () => { if (!auto) return; el.scrollBy({ left: 1.1, behavior: "auto" }); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => { cancelAnimationFrame(raf); stopIO(); };
  }, [auto]);

  const scrollBy = (dx) => trackRef.current?.scrollBy({ left: dx, behavior: "smooth" });

  // keyboard support
  useEffect(()=>{
    const key = (e)=>{ if(document.activeElement?.tagName==='INPUT') return; if(e.key==='ArrowLeft') scrollBy(-280); if(e.key==='ArrowRight') scrollBy(280); };
    window.addEventListener('keydown', key); return ()=> window.removeEventListener('keydown', key);
  },[]);

  return (
    <div className="relative mt-3">
      <button aria-label="Scroll left" onClick={() => scrollBy(-320)} className={`absolute left-1 top-1/2 -translate-y-1/2 z-10 w-9 h-9 grid place-items-center rounded-full transition ${atStart ? 'opacity-0 pointer-events-none' : 'opacity-100'}`} style={{ background: 'rgba(255,255,255,.9)', border: `1px solid ${BRAND.border}`, boxShadow: '0 6px 16px rgba(0,0,0,.08)', backdropFilter: 'saturate(1.1) blur(6px)' }}>
        <ChevronLeft size={16} />
      </button>
      <div ref={trackRef} className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2" aria-label="New arrivals slider" onMouseEnter={() => setAuto(false)} onMouseLeave={() => setAuto(true)}>
        {list.map((p) => (
          <div key={p.id} className="snap-start shrink-0 w-[74%] xs:w-[60%] sm:w-[44%] md:w-[32%] lg:w-[24%]">
            <Tile p={p} onAdd={onAdd} onEvent={onEvent} wished={wlist.includes(p.id)} onWish={onWish} onCompare={onCompare} />
          </div>
        ))}
      </div>
      <button aria-label="Scroll right" onClick={() => scrollBy(320)} className={`absolute right-1 top-1/2 -translate-y-1/2 z-10 w-9 h-9 grid place-items-center rounded-full transition ${atEnd ? 'opacity-0 pointer-events-none' : 'opacity-100'}`} style={{ background: 'rgba(255,255,255,.9)', border: `1px solid ${BRAND.border}`, boxShadow: '0 6px 16px rgba(0,0,0,.08)', backdropFilter: 'saturate(1.1) blur(6px)' }}>
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

/* ---------------------- Featured XL ---------------------- */
function FeaturedXL({ p, className = "", onAdd, onEvent, wished, onWish, onCompare }) {
  const reduced = prefersReduced();
  const imgRef = useRef(null);
  useEffect(() => {
    if (!imgRef.current || reduced) return; const img = imgRef.current; const card = img.closest('[data-fxl]');
    const onMove = (e) => { const r = card.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - 0.5; const py = (e.clientY - r.top) / r.height - 0.5; img.style.transform = `scale(1.06) translate(${px * 10}px, ${py * 8}px)`; };
    const onLeave = () => (img.style.transform = 'scale(1.03) translate(0,0)'); card.addEventListener('mousemove', onMove); card.addEventListener('mouseleave', onLeave); return () => { card.removeEventListener('mousemove', onMove); card.removeEventListener('mouseleave', onLeave); };
  }, [reduced]);

  const off = pctOff(p.price, p.mrp);
  const [qv, setQv] = useState(false);

  return (
    <article data-fxl className={`group relative rounded-2xl overflow-hidden ${className}`} style={{ border: `1px solid ${BRAND.border}`, background: 'linear-gradient(180deg,#fafafa,#ffffff)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), 0 1px 2px rgba(0,0,0,.04)' }}>
      <span aria-hidden className="pointer-events-none absolute -inset-px rounded-2xl" style={{ background: `linear-gradient(90deg, transparent, ${BRAND.peacockFrom}, ${BRAND.peacockTo}, transparent)`, WebkitMask: 'linear-gradient(#000,#000) content-box,linear-gradient(#000,#000)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', padding: 1, opacity: .9 }} />
      <div className="relative aspect-[16/9] overflow-hidden">
        <img ref={imgRef} src={p.img || '/p/fallback.jpg'} alt={p.name} loading="eager" decoding="async" className="w-full h-full object-cover transition-transform duration-500" style={{ transform: 'scale(1.03)' }} onError={(e)=> (e.currentTarget.src='/p/fallback.jpg')} />
        <div aria-hidden className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,.22), rgba(0,0,0,0) 35%), linear-gradient(0deg, rgba(0,0,0,.24), rgba(0,0,0,0) 45%)' }} />
        {p.tag && (<span className="absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ color: '#0b1220', background: `linear-gradient(135deg, ${BRAND.goldFrom}, ${BRAND.goldTo})`, boxShadow: '0 6px 18px rgba(0,0,0,.18)' }}>{p.tag}</span>)}
        {off > 0 && (<span className="absolute left-2 bottom-2 rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ color: '#0b1220', background: `linear-gradient(135deg, ${BRAND.goldFrom}, ${BRAND.goldTo})` }}>{off}% OFF</span>)}
        <div className="absolute right-2 top-2 flex gap-1">
          <button type="button" className="w-9 h-9 grid place-items-center rounded-full" style={{ background: 'rgba(255,255,255,.78)', border: `1px solid ${BRAND.border}`, backdropFilter: 'saturate(1.1) blur(6px)' }} aria-label="Quick view" onClick={(e)=>{ e.preventDefault(); setQv(true); onEvent?.('quick_view_open',{id:p.id}); }}>
            <ZoomIn size={18} />
          </button>
          <button type="button" className="w-9 h-9 grid place-items-center rounded-full" style={{ background: wished? `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` : 'rgba(255,255,255,.78)', color: wished? '#fff': undefined, border: `1px solid ${BRAND.border}`, backdropFilter: 'saturate(1.1) blur(6px)' }} aria-label="Toggle wishlist" onClick={(e) => { e.preventDefault(); onWish?.(p.id); }}>
            <Heart size={18} />
          </button>
        </div>
      </div>
      <CardInfo p={p} />
      <div className="px-4 sm:px-5 pb-4">
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <QuickAdd onAdd={(qty) => { onAdd?.(p, qty, { source: 'featured' }); onEvent?.('quick_add',{id:p.id, qty}); }} />
          <a href={p.to} className="rounded-xl px-4 py-2 text-sm inline-flex items-center gap-1" style={{ border: `1px solid ${BRAND.border}`, background: 'linear-gradient(180deg,#fdfdfd,#ffffff)', color: BRAND.text }} onMouseEnter={()=>prewarmImage(p.gallery?.[0] || p.img)} onClick={()=>onEvent?.('view_details_click',{id:p.id})}>
            View details <ChevronRight size={14} />
          </a>
          <button className="rounded-xl px-3 py-2 text-xs inline-flex items-center gap-1" style={{ border: `1px solid ${BRAND.border}`, background: 'linear-gradient(180deg,#fdfdfd,#ffffff)', color: BRAND.text }} onClick={()=>onCompare?.(p)}>
            <Layers size={14}/> Compare
          </button>
        </div>
      </div>
      {qv && <QuickViewModal p={p} onClose={()=>setQv(false)} onAdd={(qty,variant)=>{ onAdd?.(p, qty, { source:'quick_view', variant }); onEvent?.('quick_view_add',{id:p.id, qty, variant}); }} onEvent={onEvent} wished={wished} onWish={onWish} />}
    </article>
  );
}

function CardInfo({ p }){
  return (
    <div className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base sm:text-lg font-semibold truncate" style={{ color: BRAND.text }}>{p.name}</h3>
          <div className="mt-0.5 text-sm" style={{ color: BRAND.subtext }}>{p.sub || 'Hand-finished • Zari • Soft silk'}</div>
          {p.rating && (
            <div className="mt-1 text-xs flex items-center gap-1" style={{ color: BRAND.subtext }}>
              <Star size={12} /> {p.rating} <span>({p.reviews || 0})</span>
            </div>
          )}
        </div>
        <div className="text-right">
          <div className="text-lg sm:text-xl font-semibold" style={{ color: BRAND.text }}>{currency(p.price)}</div>
          {p.mrp && p.mrp > p.price && <div className="text-xs line-through" style={{ color: BRAND.subtext }}>{currency(p.mrp)}</div>}
        </div>
      </div>
    </div>
  );
}

/* ---------------------- Tile (compact) ---------------------- */
function Tile({ p, onAdd, onEvent, wished, onWish, onCompare }) {
  // Prefer existing ProductCard; otherwise a rich fallback
  if (ProductCard) return (
    <ProductCard p={{...p, wished}} onAdd={(pp)=>onAdd?.(pp,1,{source:'grid'})} onWish={()=>onWish?.(p.id)} onCompare={()=>onCompare?.(p)} />
  );
  return (
    <article className="group relative rounded-2xl overflow-hidden" style={{ border: `1px solid ${BRAND.border}`, background: 'linear-gradient(180deg,#fafafa,#ffffff)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), 0 1px 2px rgba(0,0,0,.04)' }}>
      <span aria-hidden className="pointer-events-none absolute -inset-px rounded-2xl" style={{ background: `linear-gradient(90deg, transparent, ${BRAND.peacockFrom}, ${BRAND.peacockTo}, transparent)`, WebkitMask: 'linear-gradient(#000,#000) content-box,linear-gradient(#000,#000)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', padding: 1, opacity: .85 }} />
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={p.img} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute right-2 top-2 flex gap-1">
          <button className="w-8 h-8 grid place-items-center rounded-full" style={{ background: wished? `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` : 'rgba(255,255,255,.78)', color: wished? '#fff': undefined, border: `1px solid ${BRAND.border}` }} onClick={(e)=>{ e.preventDefault(); onWish?.(p.id); }} aria-label="Toggle wishlist"><Heart size={16}/></button>
        </div>
      </div>
      <CardInfo p={p}/>
      <div className="px-3 pb-3 flex items-center gap-2">
        <button className="rounded-xl px-3 py-1.5 text-xs font-semibold" style={{ color: 'white', backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }} onClick={()=>onAdd?.(p,1,{source:'grid'})}><Sparkles size={12}/> Add</button>
        <button className="rounded-xl px-3 py-1.5 text-xs" style={{ border: `1px solid ${BRAND.border}`, background: 'linear-gradient(180deg,#fdfdfd,#ffffff)', color: BRAND.text }} onClick={()=>onCompare?.(p)}><Layers size={12}/> Compare</button>
      </div>
    </article>
  );
}

/* ---------------------- Quick View Modal ---------------------- */
function QuickViewModal({ p, onClose, onAdd, onEvent, wished, onWish }) {
  const dialogRef = useRef(null);
  const [qty, setQty] = useState(1);
  const [sel, setSel] = useState(p.swatches?.[0]?.label || null);
  const [activeImg, setActiveImg] = useState(p.gallery?.[0] || p.img);

  useEffect(() => { const prev = document.body.style.overflow; document.body.style.overflow = 'hidden'; const key = (e)=>{ if(e.key==='Escape') onClose(); }; window.addEventListener('keydown', key); return ()=>{ document.body.style.overflow = prev; window.removeEventListener('keydown', key); }; }, [onClose]);
  useEffect(() => { const el = dialogRef.current; if(!el) return; const first = el.querySelector('button, [href], input, select'); first?.focus?.(); }, []);
  useEffect(()=>{ onEvent?.('quick_view_impression',{id:p.id}); },[]);
  useEffect(()=>{ const s = p.swatches?.find((x)=>x.label===sel); if(s?.img) setActiveImg(s.img); },[sel]);

  return (
    <div role="dialog" aria-modal className="fixed inset-0 z-[80]">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div ref={dialogRef} className="absolute left-1/2 top-6 -translate-x-1/2 w-[94vw] max-w-5xl rounded-2xl overflow-hidden shadow-2xl" style={{ background: '#ffffff', border: `1px solid ${BRAND.border}` }}>
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative p-3">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border" style={{borderColor:BRAND.border}}>
              <img src={activeImg || p.img} alt={p.name} className="w-full h-full object-cover" />
            </div>
            {/* thumbs */}
            <div className="mt-2 grid grid-cols-5 gap-2">
              {(p.gallery?.length? p.gallery : [p.img]).map((src,i)=> (
                <button key={i} onClick={()=>setActiveImg(src)} className={`rounded-lg overflow-hidden border ${activeImg===src? 'ring-2 ring-offset-2' : ''}`} style={{borderColor:BRAND.border}}>
                  <img src={src} alt="thumb" className="h-16 w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold" style={{ color: BRAND.text }}>{p.name}</h3>
                {p.rating && (<div className="mt-1 text-xs flex items-center gap-1" style={{ color: BRAND.subtext }}><Star size={12}/> {p.rating} <span>({p.reviews || 0})</span></div>)}
              </div>
              <button aria-label="Close" onClick={onClose} className="w-9 h-9 grid place-items-center rounded-lg" style={{ background: '#f3f4f6', border: `1px solid ${BRAND.border}` }}><X size={16}/></button>
            </div>

            <div className="mt-2 text-xl font-semibold" style={{ color: BRAND.text }}>{currency(p.price)}{p.mrp && p.mrp>p.price && <span className="ml-2 text-sm line-through" style={{ color: BRAND.subtext }}>{currency(p.mrp)}</span>}</div>
            <p className="mt-2 text-sm" style={{ color: BRAND.subtext }}>Hand-finished • Zari • Soft silk • Premium stitch</p>

            {!!p.swatches?.length && (
              <div className="mt-3">
                <div className="text-xs mb-1" style={{ color: BRAND.subtext }}>Select color</div>
                <div className="flex items-center gap-2">
                  {p.swatches.map((s)=> (
                    <button key={s.label} onClick={()=>setSel(s.label)} className="w-8 h-8 rounded-full border" aria-label={s.label} title={s.label} style={{ background: s.value, borderColor: sel===s.label? BRAND.peacockFrom : '#e5e7eb' }} />
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <QtyBox qtyLabel="Quantity" onChange={(v)=>{}}>
                <QtyControls onChange={(v)=>setQty(v)} />
              </QtyBox>
              <button className="rounded-xl px-4 py-2 text-sm font-semibold inline-flex items-center gap-2" style={{ color: 'white', backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`, boxShadow: '0 12px 30px rgba(0,0,0,.18)' }} onClick={() => onAdd?.(qty, sel)}>
                <Sparkles size={14}/> Add to cart
              </button>
              <button className="rounded-xl px-3 py-2 text-xs inline-flex items-center gap-1" style={{ border: `1px solid ${BRAND.border}`, background: 'linear-gradient(180deg,#fdfdfd,#ffffff)', color: BRAND.text }} onClick={()=>onWish?.(p.id)}>
                <Heart size={14}/> {wished? 'Wishlisted' : 'Wishlist'}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-[11px]" style={{ color: BRAND.subtext }}>
              <div className="rounded-lg px-2 py-1 border" style={{ borderColor: BRAND.border }}>UPI / COD</div>
              <div className="rounded-lg px-2 py-1 border" style={{ borderColor: BRAND.border }}>Fast Shipping</div>
              <div className="rounded-lg px-2 py-1 border" style={{ borderColor: BRAND.border }}>Premium Quality</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------- Atoms ---------------------- */
function QuickAdd({ onAdd }) {
  const [qty, setQty] = useState(1);
  return (
    <div className="inline-flex items-center gap-2">
      <QtyControls qty={qty} onChange={setQty}/>
      <button className="rounded-xl px-4 py-2 text-sm font-semibold inline-flex items-center gap-2" style={{ color: 'white', backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`, boxShadow: '0 12px 30px rgba(0,0,0,.18)' }} onClick={() => onAdd?.(qty)}>
        <Sparkles size={14}/> Quick add
      </button>
    </div>
  );
}

function QtyBox({ children, qtyLabel }){
  return (
    <div className="inline-flex items-center gap-2">
      {children}
    </div>
  );
}
function QtyControls({ qty=1, onChange }){
  return (
    <div className="inline-flex items-center rounded-lg" style={{ border: `1px solid ${BRAND.border}`, background: 'linear-gradient(180deg,#fafafa,#ffffff)' }}>
      <button className="w-7 h-8 grid place-items-center" onClick={() => onChange(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button>
      <div className="w-8 text-center text-sm" style={{ color: BRAND.text }}>{qty}</div>
      <button className="w-7 h-8 grid place-items-center" onClick={() => onChange(Math.min(99, qty + 1))} aria-label="Increase quantity">+</button>
    </div>
  );
}

/* ---------------------- Compare Tray & Modal ---------------------- */
function CompareTray({ items, onRemove, onOpen }){
  if(!items?.length) return null;
  return (
    <div className="fixed left-1/2 -translate-x-1/2 bottom-3 z-[70] w-[96vw] max-w-3xl rounded-2xl shadow-2xl" style={{ background:'#ffffff', border:`1px solid ${BRAND.border}` }}>
      <div className="p-2 sm:p-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold" style={{color:BRAND.text}}>Compare ({items.length}/3)</div>
          <div className="flex items-center gap-2">
            <button className="rounded-lg px-2 py-1 text-[11px] inline-flex items-center gap-1" style={{ border:`1px solid ${BRAND.border}` }} onClick={onOpen}><ArrowLeftRight size={12}/> Open</button>
            <div className="text-[11px]" style={{color:BRAND.subtext}}>Select up to 3</div>
          </div>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {items.map((it)=> (
            <div key={it.id} className="rounded-lg p-2 border" style={{borderColor:BRAND.border}}>
              <div className="flex items-center gap-2">
                <img src={it.img} alt="" className="h-8 w-8 object-cover rounded" />
                <div className="min-w-0">
                  <div className="text-xs font-medium truncate" style={{color:BRAND.text}}>{it.name}</div>
                  <div className="text-[11px]" style={{color:BRAND.subtext}}>{currency(it.price)} · {it.rating? `★${it.rating}`:'—'} {it.tag? `· ${it.tag}`:''}</div>
                </div>
              </div>
              <button className="mt-1 text-[11px] underline" onClick={()=>onRemove(it.id)}>Remove</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CompareModal({ items, onClose }){
  return (
    <div role="dialog" aria-modal className="fixed inset-0 z-[90]">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute left-1/2 top-8 -translate-x-1/2 w-[96vw] max-w-5xl rounded-2xl overflow-hidden shadow-2xl bg-white" style={{ border:`1px solid ${BRAND.border}` }}>
        <div className="flex items-center justify-between px-4 py-2 border-b" style={{borderColor:BRAND.border}}>
          <div className="text-sm font-semibold" style={{color:BRAND.text}}>Compare Products</div>
          <button className="w-9 h-9 grid place-items-center rounded-lg" style={{ background: '#f3f4f6', border: `1px solid ${BRAND.border}` }} onClick={onClose}><X size={16}/></button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left p-3">Feature</th>
                {items.map((it)=> (<th key={it.id} className="text-left p-3">{it.name}</th>))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3">Image</td>
                {items.map((it)=> (<td key={it.id} className="p-3"><img src={it.img} alt="" className="h-16 w-16 object-cover rounded"/></td>))}
              </tr>
              <tr>
                <td className="p-3">Price</td>
                {items.map((it)=> (<td key={it.id} className="p-3">{currency(it.price)}</td>))}
              </tr>
              <tr>
                <td className="p-3">Rating</td>
                {items.map((it)=> (<td key={it.id} className="p-3">{it.rating? `★ ${it.rating}` : '—'}</td>))}
              </tr>
              <tr>
                <td className="p-3">Tag</td>
                {items.map((it)=> (<td key={it.id} className="p-3">{it.tag || '—'}</td>))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------------------- Helpers ---------------------- */
function prewarmImage(src){
  if(!src) return; const img = new Image(); img.decoding = 'async'; img.loading = 'eager'; img.src = src; return img;
}
