// src/components/DrawersGG.jsx
// Ultra‑premium slideovers for Wishlist & Cart — open on the side (right)
// - A11y: ESC to close, focus trap, aria‑modal
// - Reduced‑motion safe; micro‑interactions; peacock + gold accents
// - Works via lightweight global events so you can trigger from anywhere:
//     document.dispatchEvent(new CustomEvent('gg:drawer', { detail: { type: 'wishlist', open: true } }))
//     document.dispatchEvent(new CustomEvent('gg:drawer', { detail: { type: 'cart', open: true } }))
// - Data: by default reads/writes localStorage keys `gg_wishlist` and `gg_cart`
//   You can feed items via props too.

import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ShoppingCart, IndianRupee, Trash2, ArrowRight, Plus, Minus } from 'lucide-react';
import { BRAND } from '../brand';

const LS_WL = 'gg_wishlist';
const LS_CART = 'gg_cart';

/*********************************
 * Public wrapper (mount once)
 *********************************/
export default function DrawersGG({ wishlist: wishlistProp, cart: cartProp, onWishlistChange, onCartChange }) {
  const [open, setOpen] = useState(null); // null | 'wishlist' | 'cart'
  const [wishlist, setWishlist] = useState(() => wishlistProp ?? loadLS(LS_WL, []));
  const [cart, setCart] = useState(() => cartProp ?? loadLS(LS_CART, []));

  // Listen to global open/close events
  useEffect(() => {
    const onEvt = (e) => {
      const { type, open } = e.detail || {};
      if (type === 'wishlist' || type === 'cart') setOpen(open ? type : null);
    };
    document.addEventListener('gg:drawer', onEvt);
    return () => document.removeEventListener('gg:drawer', onEvt);
  }, []);

  // Sync to localStorage if we own the state
  useEffect(() => { if (!wishlistProp) saveLS(LS_WL, wishlist); onWishlistChange?.(wishlist); }, [wishlist]);
  useEffect(() => { if (!cartProp) saveLS(LS_CART, cart); onCartChange?.(cart); }, [cart]);

  // Body scroll lock
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = open ? 'hidden' : prev || '';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  const close = () => setOpen(null);

  return (
    <>
      <Drawer isOpen={open === 'wishlist'} onClose={close} title="Your Wishlist" icon={<Heart size={16} /> }>
        <WishlistPanel items={wishlist} setItems={setWishlist} moveToCart={(item) => {
          setCart((c) => upsertCart(c, { ...item, qty: 1 }));
          setWishlist((w) => w.filter((x) => x.id !== item.id));
        }} />
      </Drawer>

      <Drawer isOpen={open === 'cart'} onClose={close} title="Your Cart" icon={<ShoppingCart size={16} /> }>
        <CartPanel items={cart} setItems={setCart} />
      </Drawer>
    </>
  );
}

/*********************************
 * Generic Drawer
 *********************************/
function Drawer({ isOpen, onClose, title, icon, children }) {
  const panelRef = useRef(null);
  const firstFocus = useRef(null);

  // Close on ESC
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Focus trap
  useEffect(() => {
    if (!isOpen) return;
    const root = panelRef.current; if (!root) return;
    setTimeout(() => firstFocus.current?.focus(), 0);
    const handleKey = (e) => {
      if (e.key !== 'Tab') return;
      const nodes = root.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      const list = Array.from(nodes).filter((el) => !el.hasAttribute('disabled'));
      if (!list.length) return;
      const first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    };
    root.addEventListener('keydown', handleKey);
    return () => root.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <aside
        ref={panelRef}
        className="absolute right-0 top-0 h-full w-[92vw] sm:w-[520px] bg-white shadow-2xl border-l flex flex-col"
        style={{ borderColor: BRAND.border }}
      >
        <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: BRAND.border }}>
          <div className="flex items-center gap-2">
            <div className="grid place-items-center w-8 h-8 rounded-lg" style={{ background: `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)` }}>{icon}</div>
            <div className="text-sm font-semibold" style={{ color: BRAND.text }}>{title}</div>
          </div>
          <button ref={firstFocus} onClick={onClose} className="w-9 h-9 grid place-items-center rounded-lg" style={{ background: '#f3f4f6', border: `1px solid ${BRAND.border}` }} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {children}
        </div>
      </aside>
    </div>
  );
}

/*********************************
 * Wishlist Panel
 *********************************/
function WishlistPanel({ items, setItems, moveToCart }) {
  if (!items?.length) return (
    <Empty title="Your wishlist is empty" subtitle="Tap the heart on any product to save it for later." cta={<Link className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold" to="/" style={{ color: '#fff', backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>Browse <ArrowRight size={14} /></Link>} />
  );

  return (
    <div className="space-y-3">
      {items.map((p) => (
        <div key={p.id} className="rounded-xl border bg-white overflow-hidden" style={{ borderColor: BRAND.border }}>
          <div className="flex gap-3 p-2">
            <Link to={`/product/${p.id}`} className="block w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
              <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
            </Link>
            <div className="flex-1 min-w-0">
              <Link to={`/product/${p.id}`} className="text-sm font-medium truncate" style={{ color: BRAND.text }}>{p.name}</Link>
              <div className="text-xs mt-0.5 flex items-center gap-1" style={{ color: BRAND.subtext }}>
                <IndianRupee size={12} /> {p.price}
              </div>
              <div className="mt-2 flex items-center gap-2">
                <button onClick={() => moveToCart(p)} className="rounded-lg text-xs font-semibold px-3 py-1.5" style={{ color: '#fff', backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>Move to Cart</button>
                <button onClick={() => setItems((arr) => arr.filter((x) => x.id !== p.id))} className="rounded-lg text-xs font-semibold px-3 py-1.5" style={{ border: `1px solid ${BRAND.border}`, background: '#fff', color: BRAND.text }}>
                  <Trash2 size={12} className="inline" /> Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/*********************************
 * Cart Panel
 *********************************/
function CartPanel({ items, setItems }) {
  const total = useMemo(() => items.reduce((s, it) => s + (it.price * (it.qty || 1)), 0), [items]);

  if (!items?.length) return (
    <Empty title="Your cart is empty" subtitle="Add items to cart to continue shopping." cta={<Link className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold" to="/" style={{ color: '#fff', backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>Shop Now <ArrowRight size={14} /></Link>} />
  );

  return (
    <div className="flex flex-col gap-3">
      {items.map((p) => (
        <div key={p.id} className="rounded-xl border bg-white overflow-hidden p-2" style={{ borderColor: BRAND.border }}>
          <div className="flex gap-3">
            <Link to={`/product/${p.id}`} className="block w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
              <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
            </Link>
            <div className="flex-1 min-w-0">
              <Link to={`/product/${p.id}`} className="text-sm font-medium truncate" style={{ color: BRAND.text }}>{p.name}</Link>
              <div className="text-xs mt-0.5 flex items-center gap-1" style={{ color: BRAND.subtext }}>
                <IndianRupee size={12} /> {p.price}
              </div>
              <div className="mt-2 inline-flex items-center rounded-lg border" style={{ borderColor: BRAND.border }}>
                <button className="p-1.5" onClick={() => setItems((arr) => updateQty(arr, p.id, -1))}><Minus size={14} /></button>
                <span className="px-3 text-sm">{p.qty || 1}</span>
                <button className="p-1.5" onClick={() => setItems((arr) => updateQty(arr, p.id, +1))}><Plus size={14} /></button>
              </div>
            </div>
            <button onClick={() => setItems((arr) => arr.filter((x) => x.id !== p.id))} className="w-9 h-9 grid place-items-center rounded-lg" style={{ background: '#f3f4f6', border: `1px solid ${BRAND.border}` }} aria-label="Remove">
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}

      {/* Checkout bar */}
      <div className="mt-2 sticky bottom-0 bg-white border rounded-xl p-3" style={{ borderColor: BRAND.border }}>
        <div className="flex items-center justify-between">
          <div className="text-sm" style={{ color: BRAND.text }}>
            Total: <b>₹{total}</b>
          </div>
          <Link to="/checkout" className="rounded-lg text-sm font-semibold px-3 py-2" style={{ color: '#fff', backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}

/*********************************
 * Small bits
 *********************************/
function Empty({ title, subtitle, cta }) {
  return (
    <div className="grid place-items-center text-center rounded-xl border bg-white p-6" style={{ borderColor: BRAND.border }}>
      <div className="text-sm font-semibold" style={{ color: BRAND.text }}>{title}</div>
      <div className="text-xs mt-1" style={{ color: BRAND.subtext }}>{subtitle}</div>
      {cta && <div className="mt-3">{cta}</div>}
    </div>
  );
}

function loadLS(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
function saveLS(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}
function upsertCart(arr, item) {
  const i = arr.findIndex((x) => x.id === item.id);
  if (i >= 0) {
    const next = [...arr];
    next[i] = { ...next[i], qty: (next[i].qty || 1) + (item.qty || 1) };
    return next;
  }
  return [{ ...item, qty: item.qty || 1 }, ...arr];
}
function updateQty(arr, id, delta) {
  return arr.flatMap((x) => {
    if (x.id !== id) return [x];
    const q = (x.qty || 1) + delta;
    if (q <= 0) return [];
    return [{ ...x, qty: q }];
  });
}

/*********************************
 * Helpers to trigger drawers (optional)
 *********************************/
export function openWishlist() { document.dispatchEvent(new CustomEvent('gg:drawer', { detail: { type: 'wishlist', open: true } })); }
export function openCart() { document.dispatchEvent(new CustomEvent('gg:drawer', { detail: { type: 'cart', open: true } })); }
export function closeDrawers() { document.dispatchEvent(new CustomEvent('gg:drawer', { detail: { type: 'wishlist', open: false } })); document.dispatchEvent(new CustomEvent('gg:drawer', { detail: { type: 'cart', open: false } })); }
