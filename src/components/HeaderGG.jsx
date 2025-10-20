// src/components/HeaderGG.jsx
// Ultra-advanced light header for Gopal Glow (refined)
// - Centered logo, premium actions; right slide-overs for Wishlist & Cart
// - Command palette search (⌘K / Ctrl+K, /, S). M toggles menu. W wishlist, C cart. ESC closes.
// - Cleaner IA: removed duplicate/faltu links, grouped essentials
// - Micro-interactions: gradient ring hover, soft glow, animated elevation
// - Focus traps for overlays; reduced-motion safe; a11y labels & roles
// - Resilient SSR checks for localStorage + matchMedia
// - Tailwind friendly; inline styles for brand tokens so it works without Tailwind too

import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  ShoppingCart,
  Phone,
  ChevronRight,
  User,
  Heart,
  Package,
  Info,
  Mail,
  Layers,
  Clock,
  Trash2,
} from "lucide-react";
import logo from "../assets/logo.png";
// Drawers trigger helpers (ensure DrawersGG is mounted once in your AppShell)
import { openWishlist, openCart } from "./DrawersGG.jsx";

/*****************
 * Brand & utils *
 *****************/
const WHATSAPP_NUMBER = "919999999999"; // <— change once
const SUPPORT_PHONE = "+91 99999 99999"; // <— change once

const WA = (
  t = "Jai Shree Krishna! Need help with Laddu Gopal dress/jewelry."
) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t)}`;

const BRAND = {
  bg: "#ffffff",
  border: "#e5e7eb",
  text: "#111827",
  subtext: "#6b7280",
  peacockFrom: "#0ea5e9", // sky-500
  peacockTo: "#22c55e",  // green-500
  gold: "#f59e0b",
};

const SKEY = "gg_recent_searches";
const CART_KEY = "gg_cart_count"; // legacy fallback
const LS_CART = "gg_cart";

/*************************
 * Accessibility helpers *
 *************************/
function safeMatchMedia(query) {
  if (typeof window === "undefined" || !window.matchMedia) return null;
  try {
    return window.matchMedia(query);
  } catch (_) {
    return null;
  }
}

function useReducedMotion() {
  const [prefersReduced, set] = useState(false);
  useEffect(() => {
    const mq = safeMatchMedia("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const on = () => set(!!mq.matches);
    on();
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return prefersReduced;
}

// Trap focus within a container when enabled
function useFocusTrap(enabled, containerRef, firstFocusRef) {
  useEffect(() => {
    if (!enabled) return;
    const root = containerRef.current;
    if (!root) return;

    // Move focus to first focusable
    const ff =
      firstFocusRef?.current ||
      root.querySelector(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
      );
    ff?.focus?.();

    const handleKey = (e) => {
      if (e.key !== "Tab") return;
      const focusables = root.querySelectorAll(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
      );
      const list = Array.from(focusables).filter(
        (el) => !el.hasAttribute("disabled") && !el.getAttribute("aria-hidden")
      );
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        last.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    };

    root.addEventListener("keydown", handleKey);
    return () => root.removeEventListener("keydown", handleKey);
  }, [enabled, containerRef, firstFocusRef]);
}

/****************
 * Main Header  *
 ****************/
export default function HeaderGG({ cartCount: cartCountProp }) {
  const [panel, setPanel] = useState(false);
  const [tab, setTab] = useState("shop");
  const [q, setQ] = useState("");
  const [suggest, setSuggest] = useState([]);
  const [recent, setRecent] = useState(() => loadRecent());
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSuggest, setActiveSuggest] = useState(-1); // keyboard selection
  const [cartCount, setCartCount] = useState(() => getCartCount(cartCountProp));

  const loc = useLocation();
  const headerRef = useRef(null);
  const paletteRef = useRef(null);
  const panelRef = useRef(null);
  const firstFocus = useRef(null);
  const searchInputRef = useRef(null);
  const prefersReduced = useReducedMotion();

  // keep cart badge in sync with localStorage (if site updates it)
  useEffect(() => {
    const on = () => setCartCount(getCartCount(cartCountProp));
    window.addEventListener("storage", on);
    return () => window.removeEventListener("storage", on);
  }, [cartCountProp]);

  useEffect(() => setPanel(false), [loc]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      const key = e.key?.toLowerCase?.();
      if (key === "escape") {
        setPanel(false);
        setSearchOpen(false);
      }
      const metaK = key === "k" && (e.ctrlKey || e.metaKey);
      if (metaK || e.key === "/" || key === "s") {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 0);
      }
      if (key === "m") setPanel((v) => !v);
      if (key === "w") {
        e.preventDefault();
        openWishlist();
      }
      if (key === "c") {
        e.preventDefault();
        openCart();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Elevation & translucency on scroll
  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      if (!headerRef.current) return;
      headerRef.current.style.boxShadow =
        y > 8 ? "0 8px 24px rgba(0,0,0,.08)" : "none";
      headerRef.current.style.backdropFilter =
        y > 8 ? "saturate(1.15) blur(8px)" : "saturate(1) blur(0px)";
      headerRef.current.style.backgroundColor =
        y > 8 ? "rgba(255,255,255,.9)" : BRAND.bg;
      if (!prefersReduced) {
        headerRef.current.style.transition =
          "box-shadow .3s ease, backdrop-filter .3s ease, background-color .3s ease";
      }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [prefersReduced]);

  // Body scroll lock when overlays open
  useEffect(() => {
    const locking = panel || searchOpen;
    const prev = document.body.style.overflow;
    document.body.style.overflow = locking ? "hidden" : prev || "";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [panel, searchOpen]);

  // Suggestions (debounced)
  useEffect(() => {
    const base = [
      "silk dress",
      "mukut premium",
      "bansuri gold",
      "janmashtami set",
      "daily wear",
      "kanha haar",
    ];
    const id = setTimeout(() => {
      if (!q) return setSuggest(base.slice(0, 5));
      const s = base
        .filter((x) => x.toLowerCase().includes(q.toLowerCase()))
        .slice(0, 5);
      setSuggest(s.length ? s : base.slice(0, 5));
      setActiveSuggest(-1);
    }, 120);
    return () => clearTimeout(id);
  }, [q]);

  // Focus traps
  useFocusTrap(searchOpen, paletteRef, searchInputRef);
  useFocusTrap(panel, panelRef, firstFocus);

  // NOTE: search now routes to /shop?q=...
  const goSearch = useCallback(
    (term) => {
      const v = (term ?? q).trim();
      if (!v) return;
      saveRecent(v);
      setRecent(loadRecent());
      setSearchOpen(false);
      window.location.href = "/shop?q=" + encodeURIComponent(v);
    },
    [q]
  );

  const onSuggestKey = (e) => {
    if (!suggest.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSuggest((i) => (i + 1) % suggest.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSuggest((i) => (i - 1 + suggest.length) % suggest.length);
    } else if (e.key === "Enter" && activeSuggest >= 0) {
      e.preventDefault();
      goSearch(suggest[activeSuggest]);
    }
  };

  const gradientBorder = useMemo(
    () => ({
      backgroundImage: `linear-gradient(to right, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
    }),
    []
  );

  return (
    <header className="sticky top-0 z-50" role="banner">
      {/* Peacock gradient hairline for premium feel */}
      <div className="h-[2px] w-full" style={gradientBorder} aria-hidden />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] rounded px-2 py-1 bg-white border"
        style={{ borderColor: BRAND.border, color: BRAND.text }}
      >
        Skip to content
      </a>

      <div
        ref={headerRef}
        className="transition-[box-shadow,backdrop-filter,background-color] duration-300"
        style={{
          backgroundColor: BRAND.bg,
          borderBottom: `1px solid ${BRAND.border}`,
        }}
      >
        <div className="max-w-7xl mx-auto h-16 px-3 sm:px-6 lg:px-8 grid grid-cols-[auto_1fr_auto] items-center gap-3">
          {/* LEFT: menu toggle */}
          <div className="flex items-center">
            <ActionBtn
              label="Menu"
              icon={<Menu size={18} />}
              onClick={() => setPanel(true)}
            />
          </div>

          {/* CENTER: logo (retina crisp) */}
          <div className="flex items-center justify-center">
            <Link to="/" className="inline-flex" aria-label="Gopal Glow home">
              <img
                src={logo}
                alt="Gopal Glow"
                className="h-12 sm:h-14 w-auto"
                loading="eager"
                decoding="async"
              />
            </Link>
          </div>

          {/* RIGHT: action buttons */}
          <div className="flex items-center justify-end gap-2">
            <ActionBtn
              label="Search"
              icon={<Search size={16} />}
              onClick={() => setSearchOpen(true)}
              hotkey="⌘K"
            />

            {/* Wishlist drawer trigger */}
            <button aria-label="Wishlist" onClick={() => openWishlist()}>
              <ActionBtn asLink label="Wishlist" icon={<Heart size={16} />} />
            </button>

            {/* Profile route */}
            <Link to="/account" aria-label="Profile">
              <ActionBtn asLink label="Profile" icon={<User size={16} />} />
            </Link>

            {/* Cart drawer trigger with live badge */}
            <button className="relative" aria-label="Cart" onClick={() => openCart()}>
              <ActionBtn asLink label="Cart" icon={<ShoppingCart size={18} />} />
              <span
                aria-label={`${cartCount} items in cart`}
                className="absolute -right-1 -top-1 grid h-5 min-w-[1.25rem] place-items-center rounded-full px-1 text-[10px] font-semibold text-white shadow"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
                }}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* SEARCH OVERLAY (command palette) */}
      {searchOpen && (
        <div className="fixed inset-0 z-[65]" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/30" onClick={() => setSearchOpen(false)} />
          <div
            ref={paletteRef}
            className="absolute left-1/2 top-12 -translate-x-1/2 w-[92vw] max-w-2xl rounded-2xl shadow-2xl overflow-hidden"
            style={{ backgroundColor: "#ffffff", border: `1px solid ${BRAND.border}` }}
          >
            <div className="p-3 sm:p-4 flex items-center gap-2 border-b" style={{ borderColor: BRAND.border }}>
              <Search size={18} style={{ color: BRAND.subtext }} />
              <input
                ref={searchInputRef}
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") return goSearch();
                  onSuggestKey(e);
                }}
                placeholder="Search dress, mukut, bansuri…"
                className="bg-transparent outline-none w-full text-base"
                style={{ color: BRAND.text }}
                aria-label="Search products"
              />
              <kbd
                className="hidden sm:inline-flex items-center gap-1 rounded border px-1.5 text-[10px]"
                style={{ borderColor: BRAND.border, color: BRAND.subtext }}
              >
                Enter
              </kbd>
              <button
                onClick={() => goSearch()}
                className="rounded-lg text-sm font-semibold px-3 py-1.5 ml-2"
                style={{ color: "white", backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}
              >
                Go
              </button>
            </div>

            <div className="p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SuggestionBlock suggest={suggest} onPick={goSearch} active={activeSuggest} />
              <RecentBlock recent={recent} onPick={goSearch} onChange={() => setRecent(loadRecent())} />
            </div>
          </div>
        </div>
      )}

      {/* MAIN PANEL */}
      {panel && (
        <div className="fixed inset-0 z-[60]" aria-modal="true" role="dialog">
          <div className="absolute inset-0 bg-black/40" onClick={() => setPanel(false)} />
          <SidePanel panelRef={panelRef} firstFocus={firstFocus} setPanel={setPanel} tab={tab} setTab={setTab} />
        </div>
      )}
    </header>
  );
}

/***************
 * Reusable UI *
 ***************/
function ActionBtn({ label, icon, onClick, asLink, hotkey }) {
  const common = {
    className: "group relative inline-flex items-center gap-2 rounded-xl h-9 px-3 transition-all",
    style: {
      border: `1px solid ${BRAND.border}`,
      color: BRAND.text,
      background: "linear-gradient(180deg,#fafafa,#ffffff)",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,.6), 0 1px 2px rgba(0,0,0,.04)",
    },
    onMouseEnter: (e) => {
      e.currentTarget.style.boxShadow =
        "inset 0 1px 0 rgba(255,255,255,.8), 0 6px 18px rgba(0,0,0,.08)";
      e.currentTarget.style.transform = "translateY(-1px)";
    },
    onMouseLeave: (e) => {
      e.currentTarget.style.boxShadow =
        "inset 0 1px 0 rgba(255,255,255,.6), 0 1px 2px rgba(0,0,0,.04)";
      e.currentTarget.style.transform = "translateY(0)";
    },
  };

  if (asLink) {
    return (
      <span {...common}>
        <span className="relative">
          <span
            className="pointer-events-none absolute -inset-2 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100"
            aria-hidden
            style={{ backgroundImage: `radial-gradient(24px 16px at 50% 50%, ${BRAND.peacockFrom}22, transparent)` }}
          />
          {icon}
        </span>
        <span className="hidden sm:inline text-sm">{label}</span>
        {hotkey && (
          <kbd
            className="hidden lg:inline-flex items-center gap-1 rounded border px-1.5 text-[10px] ml-1"
            style={{ borderColor: BRAND.border, color: BRAND.subtext }}
          >
            {hotkey}
          </kbd>
        )}
      </span>
    );
  }

  return (
    <button {...common} onClick={onClick}>
      <span className="relative">
        <span
          className="pointer-events-none absolute -inset-2 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100"
          aria-hidden
          style={{ backgroundImage: `radial-gradient(24px 16px at 50% 50%, ${BRAND.peacockFrom}22, transparent)` }}
        />
        {icon}
      </span>
      <span className="hidden sm:inline text-sm">{label}</span>
      {hotkey && (
        <kbd
          className="hidden lg:inline-flex items-center gap-1 rounded border px-1.5 text-[10px] ml-1"
          style={{ borderColor: BRAND.border, color: BRAND.subtext }}
        >
          {hotkey}
        </kbd>
      )}
    </button>
  );
}

function SuggestionBlock({ suggest, onPick, active }) {
  return (
    <div>
      <div className="text-xs mb-1" style={{ color: BRAND.subtext }}>
        Suggestions
      </div>
      <div className="flex flex-wrap gap-2">
        {suggest.map((s, i) => (
          <button
            key={s}
            onClick={() => onPick(s)}
            className="text-xs rounded-full px-2.5 py-1 focus:outline-none focus:ring"
            style={{
              backgroundColor: i === active ? "#e5f6ff" : "#f3f4f6",
              border: `1px solid ${BRAND.border}`,
              color: BRAND.text,
            }}
            aria-current={i === active}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function RecentBlock({ recent, onPick, onChange }) {
  return (
    <div>
      <div className="text-xs mb-1 flex items-center justify-between" style={{ color: BRAND.subtext }}>
        <span>Recent</span>
        {recent.length > 0 && (
          <button
            onClick={() => {
              clearRecent();
              onChange?.();
            }}
            className="inline-flex items-center gap-1 text-xs"
            style={{ color: BRAND.subtext }}
          >
            <Trash2 size={12} /> Clear
          </button>
        )}
      </div>
      <div className="space-y-1">
        {recent.slice(0, 6).map((r) => (
          <button
            key={r}
            onClick={() => onPick(r)}
            className="w-full flex items-center justify-between rounded-lg px-3 py-2 hover:bg-gray-50 focus:outline-none focus:ring"
            style={{ border: `1px solid ${BRAND.border}` }}
          >
            <span className="flex items-center gap-2" style={{ color: BRAND.text }}>
              <Clock size={14} style={{ color: BRAND.subtext }} /> {r}
            </span>
            <ChevronRight size={16} style={{ color: BRAND.subtext }} />
          </button>
        ))}
        {recent.length === 0 && (
          <div className="text-xs" style={{ color: BRAND.subtext }}>
            No recent searches
          </div>
        )}
      </div>
    </div>
  );
}

function SidePanel({ panelRef, firstFocus, setPanel, tab, setTab }) {
  return (
    <div
      ref={panelRef}
      className="absolute right-0 top-0 h-full w-[92vw] sm:w-[560px] shadow-2xl flex flex-col"
      style={{ backgroundColor: "#ffffff", color: BRAND.text, borderLeft: `1px solid ${BRAND.border}` }}
      aria-label="Main menu"
    >
      <div className="px-4 sm:px-5 py-3 sm:py-4 border-b flex items-center justify-between" style={{ borderColor: BRAND.border }}>
        <div className="flex items-center gap-2">
          <img src={logo} alt="Gopal Glow" className="h-10" />
          <span className="text-xs" style={{ color: BRAND.subtext }}>
            Menu
          </span>
        </div>
        <button
          ref={firstFocus}
          onClick={() => setPanel(false)}
          className="w-9 h-9 grid place-items-center rounded-lg"
          style={{ backgroundColor: "#f3f4f6", border: `1px solid ${BRAND.border}` }}
          aria-label="Close menu"
        >
          <X size={18} />
        </button>
      </div>

      <div className="px-4 sm:px-5 pt-3 flex gap-2" role="tablist" aria-label="Menu tabs">
        {[
          { id: "shop", label: "Shop" },
          { id: "account", label: "Account" },
          { id: "help", label: "Help" },
        ].map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className="px-3 h-9 rounded-lg text-sm"
            style={{
              color: tab === t.id ? BRAND.text : BRAND.subtext,
              background: tab === t.id ? "#f3f4f6" : "transparent",
              border: `1px solid ${tab === t.id ? BRAND.border : "transparent"}`,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-5 space-y-6 overflow-y-auto" style={{ height: "calc(100% - 112px)" }}>
        {tab === "shop" && <ShopSection />}
        {tab === "account" && <AccountSection />}
        {tab === "help" && <HelpSection />}
        <div className="text-[11px] pt-2" style={{ color: BRAND.subtext, borderTop: `1px solid ${BRAND.border}` }}>
          © Gopal Glow
        </div>
      </div>
    </div>
  );
}

function ShopSection() {
  return (
    <div>
      <SectionTitle>Quick Links</SectionTitle>
      {/* Kept ONLY commerce-essential links to avoid duplicates/faltu */}
      <div className="grid grid-cols-2 gap-2">
        {/* UPDATED: point everything to /shop with params */}
        <Tile to="/shop?tag=new">New</Tile>
        <Tile to="/shop?c=Dresses">Dresses</Tile>
        <Tile to="/shop?c=Jewelry">Jewelry</Tile>
        <Tile to="/shop?c=Sets">Festival Sets</Tile>
        <Tile to="/shop?size=guide">Size Guide</Tile>
        <Tile to="/shop?info=shipping">Shipping</Tile>
      </div>

      <div className="mt-5 space-y-1">
        {/* UPDATED: tag rows → /shop?tag=... */}
        <LinkRow to="/shop?tag=premium" label="Premium Gold" sub="Zari, stones, regal" icon={<Layers size={16} style={{ color: BRAND.subtext }} />} />
        <LinkRow to="/shop?tag=janmashtami" label="Janmashtami" sub="Festive limited" icon={<Layers size={16} style={{ color: BRAND.subtext }} />} />
        <LinkRow to="/shop?tag=daily" label="Daily Wear" sub="Soft & comfy" icon={<Layers size={16} style={{ color: BRAND.subtext }} />} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <a href={WA("I want to order from Gopal Glow")} className="block">
          <div
            className="w-full rounded-xl px-4 py-3 text-center font-semibold"
            style={{ color: "white", background: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}
          >
            Order on WhatsApp
          </div>
        </a>
        <a href={WA()} className="block">
          <div
            className="w-full rounded-xl px-4 py-3 text-center font-semibold"
            style={{ background: `linear-gradient(135deg, ${BRAND.gold}, #fde68a)`, color: "#111" }}
          >
            WhatsApp Support
          </div>
        </a>
      </div>
    </div>
  );
}

function AccountSection() {
  return (
    <div>
      <SectionTitle>Your Account</SectionTitle>
      <div className="space-y-1">
        <LinkRow to="/account" label="My Profile" sub="Login / Manage account" icon={<User size={16} style={{ color: BRAND.subtext }} />} />

        {/* Wishlist/Cart open drawers (no duplicate routes) */}
        <button
          onClick={openWishlist}
          className="w-full flex items-center justify-between rounded-xl px-3 py-2 hover:bg-gray-50"
          style={{ border: `1px solid ${BRAND.border}` }}
        >
          <div className="flex items-center gap-2">
            <Heart size={16} style={{ color: BRAND.subtext }} />
            <div className="text-sm" style={{ color: BRAND.text }}>
              Wishlist
            </div>
          </div>
          <ChevronRight size={16} style={{ color: BRAND.subtext }} />
        </button>

        <button
          onClick={openCart}
          className="w-full flex items-center justify-between rounded-xl px-3 py-2 hover:bg-gray-50"
          style={{ border: `1px solid ${BRAND.border}` }}
        >
          <div className="flex items-center gap-2">
            <ShoppingCart size={16} style={{ color: BRAND.subtext }} />
            <div className="text-sm" style={{ color: BRAND.text }}>
              Cart
            </div>
          </div>
          <ChevronRight size={16} style={{ color: BRAND.subtext }} />
        </button>

        <LinkRow to="/orders" label="Orders" sub="Track & manage" icon={<Package size={16} style={{ color: BRAND.subtext }} />} />
      </div>
    </div>
  );
}

function HelpSection() {
  return (
    <div>
      <SectionTitle>Help & Info</SectionTitle>
      <div className="space-y-1">
        <LinkRow to="/about" label="About Us" sub="Our story" icon={<Info size={16} style={{ color: BRAND.subtext }} />} />
        <LinkRow to="/contact" label="Contact Us" sub="We're here to help" icon={<Mail size={16} style={{ color: BRAND.subtext }} />} />
        <a
          href={`tel:${SUPPORT_PHONE.replace(/\s+/g, "")}`}
          className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-gray-50"
          style={{ border: `1px solid ${BRAND.border}` }}
        >
          <div className="flex items-center gap-2">
            <Phone size={16} style={{ color: BRAND.subtext }} />
            <div className="text-sm" style={{ color: BRAND.text }}>
              Call support
            </div>
          </div>
          <ChevronRight size={16} style={{ color: BRAND.subtext }} />
        </a>
      </div>
    </div>
  );
}

/*******************
 * Small components *
 *******************/
function SectionTitle({ children }) {
  return <div className="text-sm font-semibold mb-2">{children}</div>;
}

function Tile({ to, children }) {
  return (
    <NavLink
      to={to}
      className="block rounded-xl px-3 py-2 text-sm hover:bg-gray-50 focus:outline-none focus:ring"
      style={{ border: `1px solid ${BRAND.border}`, backgroundColor: "#fafafa", color: BRAND.text }}
    >
      {children}
    </NavLink>
  );
}

function LinkRow({ to, label, sub, icon }) {
  return (
    <NavLink
      to={to}
      className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-gray-50 focus:outline-none focus:ring"
      style={{ border: `1px solid ${BRAND.border}` }}
    >
      <div className="flex items-center gap-2">
        {icon}
        <div className="text-sm" style={{ color: BRAND.text }}>
          {label}
        </div>
      </div>
      <div className="flex items-center gap-2">
        {sub && (
          <div className="text-xs" style={{ color: BRAND.subtext }}>
            {sub}
          </div>
        )}
        <ChevronRight size={16} style={{ color: BRAND.subtext }} />
      </div>
    </NavLink>
  );
}

/************************
 * Recent search helpers *
 ************************/
function safeLocalStorageGet(key) {
  try {
    if (typeof localStorage === "undefined") return null;
    return localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}
function safeLocalStorageSet(key, val) {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(key, val);
  } catch (_) {}
}
function safeLocalStorageRemove(key) {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.removeItem(key);
  } catch (_) {}
}

function loadRecent() {
  const raw = safeLocalStorageGet(SKEY);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}
function saveRecent(q) {
  const arr = loadRecent();
  const next = [q, ...arr.filter((x) => x !== q)].slice(0, 10);
  safeLocalStorageSet(SKEY, JSON.stringify(next));
}
function clearRecent() {
  safeLocalStorageRemove(SKEY);
}

// Prefer gg_cart total qty; fall back to legacy gg_cart_count or prop
function getCartCount(override) {
  if (typeof override === "number") return override;
  try {
    const raw = safeLocalStorageGet(LS_CART);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        const total = arr.reduce((s, it) => s + (Number.isFinite(+it?.qty) ? +it.qty : 1), 0);
        if (Number.isFinite(total)) return Math.max(0, total);
      }
    }
    const v = parseInt(safeLocalStorageGet(CART_KEY) || "0", 10);
    return Number.isFinite(v) ? Math.max(0, v) : 0;
  } catch {
    return 0;
  }
}
