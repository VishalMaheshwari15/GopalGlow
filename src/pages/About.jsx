import { Link } from "react-router-dom";
import { Crown, Gem, ShieldCheck, Truck, IndianRupee, Sparkles, Star } from "lucide-react";
import { BRAND, WA } from "../brand";
import logo from "../assets/logo.png";

export default function About() {
  return (
    <main id="main" className="min-h-screen" style={{ backgroundColor: BRAND.bg, color: BRAND.text }}>
      {/* ====== HERO with BIG LOGO ====== */}
      <section className="relative overflow-hidden">
        {/* Aurora background */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(800px 320px at 12% 0%, ${BRAND.peacockFrom}22, transparent),
              radial-gradient(900px 360px at 88% 100%, ${BRAND.peacockTo}22, transparent)
            `,
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pb-14">
          {/* Logo centerpiece */}
          <div className="flex flex-col items-center text-center">
            {/* soft glow behind logo */}
            <div
              aria-hidden
              className="absolute -z-0"
              style={{
                top: "2.5rem",
                left: "50%",
                transform: "translateX(-50%)",
                width: 420,
                height: 420,
                borderRadius: 9999,
                filter: "blur(60px)",
                background: `conic-gradient(from 180deg at 50% 50%, ${BRAND.peacockFrom}55, ${BRAND.peacockTo}55, transparent 65%)`,
                opacity: 0.6,
                maxWidth: "80vw",
              }}
            />
            <div
              className="relative rounded-3xl p-4 sm:p-5 bg-white/70 backdrop-blur"
              style={{
                border: `1px solid ${BRAND.border}`,
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,.6), 0 20px 60px rgba(0,0,0,.10)",
              }}
            >
              {/* golden ring */}
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-[6px] rounded-[24px]"
                style={{
                  border: `1.5px solid ${BRAND.gold}55`,
                  boxShadow: `0 0 0 6px #fff, 0 0 40px ${BRAND.gold}44`,
                }}
              />
              <img
                src={logo}
                alt="Gopal Glow"
                className="relative block"
                style={{
                  height: "132px",
                  width: "auto",
                  objectFit: "contain",
                }}
              />
            </div>

            <h1 className="mt-6 text-[28px] sm:text-[36px] font-extrabold tracking-tight">
              Gopal Glow — Divine Looks, Premium Finish
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base" style={{ color: BRAND.subtext }}>
              Laddu Gopal dresses, mukuts, bansuris & festive sets — curated with comfort, color
              harmony and long-lasting craftsmanship.
            </p>

            {/* Hero CTAs */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/collections"
                className="rounded-xl px-4 py-2 text-sm font-semibold"
                style={{
                  color: "#fff",
                  backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
                  boxShadow: "0 12px 28px rgba(0,0,0,.12)",
                }}
              >
                Explore Collections
              </Link>
              <a
                href={WA("Hi! I want premium suggestions for Laddu Gopal.")}
                className="rounded-xl px-4 py-2 text-sm font-semibold"
                style={{ border: `1px solid ${BRAND.border}`, background: "#fafafa" }}
              >
                WhatsApp Us
              </a>
            </div>

            {/* Trust mini-badges */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 w-full max-w-3xl">
              <MiniTrust icon={<Sparkles size={14} />} label="Premium Craft" />
              <MiniTrust icon={<Truck size={14} />} label="Fast Shipping" />
              <MiniTrust icon={<ShieldCheck size={14} />} label="Quality Checked" />
              <MiniTrust icon={<IndianRupee size={14} />} label="UPI Extra 3% OFF" />
            </div>
          </div>
        </div>
      </section>

      {/* ====== STORY & FEATURES ====== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Brand Story */}
          <div
            className="rounded-2xl p-6 sm:p-8 bg-white"
            style={{ border: `1px solid ${BRAND.border}` }}
          >
            <h2 className="text-xl font-semibold">Our Story</h2>
            <p className="mt-3 text-sm leading-6" style={{ color: BRAND.subtext }}>
              From the lanes of vibrant bazaars to your home mandir, we blend tradition with a
              premium finish. Each piece is curated for perfect fit, color harmony, and comfort —
              for daily darshan or festive utsav.
            </p>
            <p className="mt-3 text-sm leading-6" style={{ color: BRAND.subtext }}>
              Expect fine fabrics, neat zari work, and secure embellishments — so your Kanha always
              looks divine.
            </p>

            {/* Stats strip */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <Stat head="10k+" sub="Happy Customers" />
              <Stat head="250+" sub="Designs" />
              <Stat head="4.9" sub="Avg Rating" icon={<Star size={12} />} />
            </div>
          </div>

          {/* Feature Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            <FeatureCard
              icon={<Crown size={20} />}
              title="Premium Craft"
              text="Rich fabrics, neat finishing & elegant stonework."
            />
            <FeatureCard
              icon={<Gem size={20} />}
              title="Curated Sets"
              text="Festive editions & color-coordinated combinations."
            />
            <FeatureCard
              icon={<Truck size={20} />}
              title="Pan-India Delivery"
              text="Careful packing to protect delicate pieces."
            />
            <FeatureCard
              icon={<ShieldCheck size={20} />}
              title="Trusted Quality"
              text="Strict checks — what you see is what you get."
            />
          </div>
        </div>

        {/* Info strip */}
        <div
          className="mt-10 rounded-2xl grid sm:grid-cols-3 gap-3 p-4 bg-white"
          style={{ border: `1px solid ${BRAND.border}` }}
        >
          <LineItem icon={<IndianRupee size={16} />} head="Easy Payments" sub="UPI, Cards — 3% off on UPI" />
          <LineItem icon={<Truck size={16} />} head="Free Shipping" sub="Eligible orders ₹999+" />
          <LineItem icon={<ShieldCheck size={16} />} head="Support" sub="Mon–Sat, 10:00–19:00 IST" />
        </div>
      </section>
    </main>
  );
}

/* ---------- Small Components ---------- */

function MiniTrust({ icon, label }) {
  return (
    <div
      className="flex items-center justify-center gap-2 rounded-xl px-3 py-2 bg-white"
      style={{ border: `1px solid ${BRAND.border}` }}
    >
      <span className="w-6 h-6 grid place-items-center rounded-lg" style={{ background: "#f3f4f6" }}>
        {icon}
      </span>
      <span className="text-xs font-medium">{label}</span>
    </div>
  );
}

function Stat({ head, sub, icon }) {
  return (
    <div
      className="rounded-xl px-4 py-3 text-center bg-[#fafafa]"
      style={{ border: `1px solid ${BRAND.border}` }}
    >
      <div className="text-lg font-extrabold flex items-center justify-center gap-1">
        {head} {icon}
      </div>
      <div className="text-[11px]" style={{ color: BRAND.subtext }}>
        {sub}
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <div
      className="rounded-2xl p-5 bg-white"
      style={{
        border: `1px solid ${BRAND.border}`,
        background: "linear-gradient(180deg,#ffffff,#fafafa)",
      }}
    >
      <div
        className="w-10 h-10 grid place-items-center rounded-xl mb-3"
        style={{
          background: "#f3f4f6",
          border: `1px solid ${BRAND.border}`,
          boxShadow: "inset 0 1px 0 rgba(255,255,255,.7)",
        }}
      >
        {icon}
      </div>
      <div className="font-semibold">{title}</div>
      <div className="mt-1 text-sm" style={{ color: BRAND.subtext }}>
        {text}
      </div>
    </div>
  );
}

function LineItem({ icon, head, sub }) {
  return (
    <div className="flex items-center gap-3 rounded-xl px-3 py-2 bg-white" style={{ border: `1px solid ${BRAND.border}` }}>
      <div className="w-8 h-8 grid place-items-center rounded-lg" style={{ background: "#f3f4f6" }}>
        {icon}
      </div>
      <div>
        <div className="text-sm font-semibold">{head}</div>
        <div className="text-xs" style={{ color: BRAND.subtext }}>
          {sub}
        </div>
      </div>
    </div>
  );
}
