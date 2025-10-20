// src/pages/Profile.jsx (DESIGN‑ONLY)
// Ultra‑premium profile dashboard — layout & visuals only (no auth, no API)
// Peacock gradient • Gold accents • Micro‑interactions • Fully responsive
// You can wire real data later; this is a polished visual shell.

import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Package,
  Heart,
  MapPin,
  Settings as SettingsIcon,
  ShieldCheck,
  IndianRupee,
  ChevronRight,
  Edit,
  LogOut,
  Star,
  Truck,
  Clock,
  CreditCard,
  Sparkles,
} from "lucide-react";

/*****************
 * Brand tokens  *
 *****************/
const BRAND = {
  peacockFrom: "#0ea5e9",
  peacockTo: "#22c55e",
  gold: "#f59e0b",
  ink: "#0f172a",
  mute: "#64748b",
  border: "#e5e7eb",
  bg: "#ffffff",
};

const BASE = typeof import.meta !== "undefined" && import.meta.env?.BASE_URL ? import.meta.env.BASE_URL : "/";

/*****************
 * Demo (design only)
 *****************/
const user = {
  name: "GG Devotee",
  email: "user@example.com",
  phone: "+91 99999 99999",
  avatar: BASE + "assets/profile/avatar.jpg",
  cover: BASE + "assets/profile/cover.jpg",
  tier: "Gold Member",
  since: "2023",
};

const orders = [
  { id: "GG-1045", date: "03 Oct 2025", total: 1299, items: 3, status: "Shipped" },
  { id: "GG-1038", date: "25 Sep 2025", total: 499, items: 1, status: "Delivered" },
  { id: "GG-1012", date: "14 Aug 2025", total: 899, items: 2, status: "Processing" },
];

const wishlist = [
  { id: 1, name: "Kundan Mukut", price: 349, img: BASE + "assets/wishlist/1.jpg" },
  { id: 2, name: "Silk Dress Blue", price: 799, img: BASE + "assets/wishlist/2.jpg" },
  { id: 3, name: "Bansuri Gold", price: 199, img: BASE + "assets/wishlist/3.jpg" },
  { id: 4, name: "Haar Premium", price: 599, img: BASE + "assets/wishlist/4.jpg" },
];

const addresses = [
  { id: 1, name: "Home", line1: "3/24 Krishna Nagar", city: "Vadodara", state: "GJ", pin: "390001" },
  { id: 2, name: "Office", line1: "402 Shubham Plaza", city: "Ahmedabad", state: "GJ", pin: "380015" },
];

/*****************
 * Page
 *****************/
export default function Profile() {
  const [tab, setTab] = useState("overview");
  return (
    <div id="main" className="min-h-screen" style={{ background: "linear-gradient(180deg,#ffffff,#f7fbff)" }}>
      <ProfileHero />
      <StickyTabs tab={tab} setTab={setTab} />

      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-12">
        {tab === "overview" && <Overview />}
        {tab === "orders" && <Orders />}
        {tab === "wishlist" && <Wishlist />}
        {tab === "addresses" && <Addresses />}
        {tab === "settings" && <SettingsPanel />}
      </section>
    </div>
  );
}

/*****************
 * Hero
 *****************/
function ProfileHero() {
  return (
    <div className="relative border-b overflow-hidden" style={{ borderColor: BRAND.border }}>
      <div
        className="h-40 sm:h-56 w-full"
        style={{
          background: `linear-gradient(135deg, ${BRAND.peacockFrom}33, ${BRAND.peacockTo}33)`,
        }}
      >
        {/* Optional cover image */}
        <img src={user.cover} onError={(e) => (e.currentTarget.style.display = "none")} alt="cover" className="w-full h-full object-cover opacity-90" />
      </div>

      {/* Card overlay */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="-mt-10 sm:-mt-14 mb-4 bg-white/95 backdrop-blur rounded-2xl border shadow-xl p-4 sm:p-5 grid grid-cols-[auto_1fr_auto] items-center gap-3" style={{ borderColor: BRAND.border }}>
          <div className="relative">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2" style={{ borderColor: "#fde68a" }}>
              <img src={user.avatar} onError={(e) => (e.currentTarget.style.display = "none")} alt="avatar" className="w-full h-full object-cover" />
            </div>
            <span className="absolute -inset-1 rounded-full pointer-events-none" style={{ background: `radial-gradient(32px 20px at 50% 50%, ${BRAND.gold}33, transparent)` }} />
          </div>

          <div>
            <div className="text-base sm:text-lg font-semibold" style={{ color: BRAND.ink }}>{user.name}</div>
            <div className="text-xs sm:text-sm flex items-center gap-2" style={{ color: BRAND.mute }}>
              <ShieldCheck size={14} /> {user.tier} • Since {user.since}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="rounded-xl text-xs sm:text-sm font-semibold px-3 py-1.5" style={{ color: "#111", background: `linear-gradient(135deg, ${BRAND.gold}, #fde68a)` }}>
              <Edit size={14} className="inline" /> Edit Profile
            </button>
            <button className="rounded-xl text-xs sm:text-sm font-semibold px-3 py-1.5" style={{ border: `1px solid ${BRAND.border}`, background: "#fff", color: BRAND.ink }}>
              <LogOut size={14} className="inline" /> Logout
            </button>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Stat icon={<Package size={16} />} label="Orders" value="12" />
          <Stat icon={<Heart size={16} />} label="Wishlist" value="18" />
          <Stat icon={<IndianRupee size={16} />} label="Savings" value="₹340" />
          <Stat icon={<Star size={16} />} label="Rating" value="4.9" />
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="rounded-2xl border bg-white p-3" style={{ borderColor: BRAND.border, boxShadow: "0 1px 2px rgba(0,0,0,.06)" }}>
      <div className="text-xs" style={{ color: BRAND.mute }}>{label}</div>
      <div className="mt-1 flex items-center gap-2">
        <div className="grid place-items-center w-7 h-7 rounded-lg" style={{ background: `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)` }}>{icon}</div>
        <div className="text-base font-semibold" style={{ color: BRAND.ink }}>{value}</div>
      </div>
    </div>
  );
}

/*****************
 * Sticky Tabs
 *****************/
function StickyTabs({ tab, setTab }) {
  const tabs = [
    { id: "overview", label: "Overview", icon: <User size={14} /> },
    { id: "orders", label: "Orders", icon: <Package size={14} /> },
    { id: "wishlist", label: "Wishlist", icon: <Heart size={14} /> },
    { id: "addresses", label: "Addresses", icon: <MapPin size={14} /> },
    { id: "settings", label: "Settings", icon: <SettingsIcon size={14} /> },
  ];
  return (
    <nav className="sticky top-16 z-[45] border-b bg-white/90 backdrop-blur" style={{ borderColor: BRAND.border }}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-11 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs whitespace-nowrap"
            style={{
              border: `1px solid ${BRAND.border}`,
              color: tab === t.id ? "#0b3d2c" : BRAND.ink,
              background: tab === t.id ? `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)` : "#fafafa",
              boxShadow: tab === t.id ? `0 0 0 2px ${BRAND.peacockFrom}22` : "inset 0 1px 0 rgba(255,255,255,.6)",
            }}
            aria-current={tab === t.id ? "page" : undefined}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

/*****************
 * Sections — DESIGN ONLY
 *****************/
function Overview() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
      <Card className="lg:col-span-2">
        <h2 className="text-sm font-semibold" style={{ color: BRAND.ink }}>Account Info</h2>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <Line label="Name" value={user.name} />
          <Line label="Tier" value={`${user.tier} (since ${user.since})`} />
          <Line label="Email" value={user.email} />
          <Line label="Phone" value={user.phone} />
        </div>
      </Card>

      <Card>
        <h2 className="text-sm font-semibold" style={{ color: BRAND.ink }}>Quick Actions</h2>
        <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
          <Action to="/orders" icon={<Truck size={14} />} label="Track Order" />
          <Action to="/wishlist" icon={<Heart size={14} />} label="View Wishlist" />
          <Action to="/checkout" icon={<CreditCard size={14} />} label="Checkout" />
          <Action to="/#offers" icon={<Sparkles size={14} />} label="Offers" />
        </div>
      </Card>
    </div>
  );
}

function Orders() {
  return (
    <Card className="mt-6">
      <h2 className="text-sm font-semibold" style={{ color: BRAND.ink }}>Your Orders</h2>
      <div className="mt-3 space-y-2">
        {orders.map((o) => (
          <div key={o.id} className="rounded-xl border p-3 bg-white" style={{ borderColor: BRAND.border }}>
            <div className="flex items-center justify-between text-sm" style={{ color: BRAND.ink }}>
              <div className="font-semibold">{o.id}</div>
              <div className="text-xs" style={{ color: BRAND.mute }}>{o.date}</div>
            </div>
            <div className="mt-1 text-xs" style={{ color: BRAND.mute }}>{o.items} items • ₹{o.total} • {o.status}</div>
            <div className="mt-2 flex items-center gap-2">
              <Link to={`/orders/${o.id}`} className="rounded-lg text-xs font-semibold px-3 py-1.5" style={{ color: "white", background: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>Details</Link>
              <Link to="/contact" className="text-xs" style={{ color: BRAND.mute }}>Need help?</Link>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Wishlist() {
  return (
    <Card className="mt-6">
      <h2 className="text-sm font-semibold" style={{ color: BRAND.ink }}>Wishlist</h2>
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {wishlist.map((p) => (
          <div key={p.id} className="rounded-2xl overflow-hidden border bg-white group" style={{ borderColor: BRAND.border }}>
            <div className="relative aspect-[4/3]">
              <img src={p.img} onError={(e) => (e.currentTarget.style.display = "none")} alt={p.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100" style={{ background: `radial-gradient(200px 120px at 70% 20%, ${BRAND.peacockFrom}22, transparent)` }} />
            </div>
            <div className="p-2">
              <div className="text-sm font-medium" style={{ color: BRAND.ink }}>{p.name}</div>
              <div className="text-xs flex items-center gap-1" style={{ color: BRAND.mute }}>
                <IndianRupee size={12} /> {p.price}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Addresses() {
  return (
    <Card className="mt-6">
      <h2 className="text-sm font-semibold" style={{ color: BRAND.ink }}>Addresses</h2>
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {addresses.map((a) => (
          <div key={a.id} className="rounded-xl border bg-white p-3" style={{ borderColor: BRAND.border }}>
            <div className="text-sm font-semibold" style={{ color: BRAND.ink }}>{a.name}</div>
            <div className="text-xs mt-1" style={{ color: BRAND.mute }}>{a.line1}</div>
            <div className="text-xs" style={{ color: BRAND.mute }}>{a.city}, {a.state} — {a.pin}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function SettingsPanel() {
  return (
    <Card className="mt-6">
      <h2 className="text-sm font-semibold" style={{ color: BRAND.ink }}>Settings</h2>
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <Input label="Full Name" placeholder={user.name} />
        <Input label="Email" placeholder={user.email} />
        <Input label="Phone" placeholder={user.phone} />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button className="rounded-xl text-sm font-semibold px-3 py-2" style={{ color: "white", background: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>Save Changes</button>
        <span className="text-xs" style={{ color: BRAND.mute }}>Design only — no backend yet</span>
      </div>
    </Card>
  );
}

/*****************
 * Small blocks
 *****************/
function Card({ children, className = "" }) {
  return (
    <div className={"rounded-2xl border bg-white p-4 " + className} style={{ borderColor: BRAND.border }}>
      {children}
    </div>
  );
}

function Line({ label, value }) {
  return (
    <div>
      <div className="text-[11px]" style={{ color: BRAND.mute }}>{label}</div>
      <div className="text-sm font-medium" style={{ color: BRAND.ink }}>{value}</div>
    </div>
  );
}

function Action({ to, icon, label }) {
  return (
    <Link to={to} className="rounded-xl border bg-white px-3 py-2 text-center" style={{ borderColor: BRAND.border }}>
      <div className="grid place-items-center w-8 h-8 mx-auto rounded-lg mb-1" style={{ background: `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)` }}>
        {icon}
      </div>
      <div className="text-xs font-medium" style={{ color: BRAND.ink }}>{label}</div>
    </Link>
  );
}

function Input({ label, placeholder }) {
  const id = useMemo(() => Math.random().toString(36).slice(2), []);
  return (
    <label htmlFor={id} className="block">
      <div className="text-[11px] mb-1" style={{ color: BRAND.mute }}>{label}</div>
      <input id={id} placeholder={placeholder} className="w-full rounded-lg px-3 py-2 text-sm" style={{ border: `1px solid ${BRAND.border}`, background: "#fff", color: BRAND.ink }} />
    </label>
  );
}
