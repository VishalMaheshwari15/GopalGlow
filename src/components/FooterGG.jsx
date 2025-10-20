import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Instagram,
  Youtube,
  Facebook,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
  IndianRupee,
  Sparkles,
} from "lucide-react";

// —— Brand palette (match HeaderGG) ——
const BRAND = {
  bgDeep: "#0b1420",
  text: "#ffffff",
  subtext: "rgba(255,255,255,.78)",
  border: "rgba(255,255,255,.12)",
  goldFrom: "#f59e0b",
  goldTo: "#fde68a",
  peacockFrom: "#0ea5e9",
  peacockTo: "#22c55e",
};

const WA = (
  t = "Jai Shree Krishna! I want updates from Gopal Glow."
) => `https://wa.me/919999999999?text=${encodeURIComponent(t)}`;

export default function FooterGG() {
  const year = new Date().getFullYear();
  const payments = useMemo(
    () => ["UPI", "PhonePe", "GPay", "Paytm", "Cards"],
    []
  );

  return (
    <footer className="mt-16 text-white/90" role="contentinfo">
      {/* gradient hairline for luxe feel */}
      <div
        className="h-0.5 w-full"
        aria-hidden
        style={{
          background: `linear-gradient(90deg, transparent, ${BRAND.peacockFrom}, ${BRAND.peacockTo}, transparent)`,
        }}
      />

      {/* body */}
      <div
        className="relative"
        style={{ backgroundColor: BRAND.bgDeep }}
      >
        {/* subtle peacock-feather ornament */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-6 mx-auto h-12 w-[80%] opacity-[.08]"
          style={{
            background:
              `radial-gradient(60% 100% at 50% -20%, ${BRAND.peacockFrom}, transparent), radial-gradient(60% 100% at 50% 120%, ${BRAND.peacockTo}, transparent)`,
            filter: "blur(16px)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-10 md:grid-cols-4">
          {/* Brand / contact */}
          <div>
            <div
              className="text-2xl font-semibold bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(135deg, ${BRAND.goldFrom}, ${BRAND.goldTo})`,
              }}
            >
              Gopal Glow
            </div>
            <p className="text-sm mt-2" style={{ color: BRAND.subtext }}>
              Designer dresses & jewelry for Laddu Gopal — crafted with bhakti in India.
            </p>

            <div className="mt-4 text-sm space-y-1" style={{ color: BRAND.subtext }}>
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <a className="underline" href="mailto:care@gopalglow.in">care@gopalglow.in</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <a className="underline" href={WA("Namaste! I have a question about an order.")}>WhatsApp +91 99999 99999</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} />
                <span>India • ₹ INR</span>
              </div>
            </div>

            <div className="mt-4 flex gap-3" aria-label="Social links">
              <a href="#" className="group inline-flex items-center justify-center h-9 w-9 rounded-full border" style={{ borderColor: BRAND.border }} aria-label="Instagram">
                <Instagram size={16} className="opacity-80 group-hover:opacity-100" />
              </a>
              <a href="#" className="group inline-flex items-center justify-center h-9 w-9 rounded-full border" style={{ borderColor: BRAND.border }} aria-label="YouTube">
                <Youtube size={16} className="opacity-80 group-hover:opacity-100" />
              </a>
              <a href="#" className="group inline-flex items-center justify-center h-9 w-9 rounded-full border" style={{ borderColor: BRAND.border }} aria-label="Facebook">
                <Facebook size={16} className="opacity-80 group-hover:opacity-100" />
              </a>
            </div>

            {/* Hindi reassurance line */}
            <p className="mt-4 text-sm" style={{ color: BRAND.subtext }}>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck size={14} /> भरोसेमंद गुणवत्ता • <Truck size={14} /> तेज़ शिपिंग
              </span>
            </p>
          </div>

          {/* Shop */}
          <div>
            <div className="font-semibold">Shop</div>
            <ul className="mt-3 space-y-1 text-sm" style={{ color: BRAND.subtext }}>
              <li><Link to="/?c=Dresses" className="hover:underline">Dresses</Link></li>
              <li><Link to="/?c=Jewelry" className="hover:underline">Jewelry</Link></li>
              <li><Link to="/?c=Sets" className="hover:underline">Festival Sets</Link></li>
              <li><Link to="/?tag=premium" className="hover:underline">Premium Gold</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <div className="font-semibold">Help</div>
            <ul className="mt-3 space-y-1 text-sm" style={{ color: BRAND.subtext }}>
              <li><a href="/#size" className="hover:underline">Size Guide</a></li>
              <li><a href="/#shipping" className="hover:underline">Shipping & Returns</a></li>
              <li><a href="/#faq" className="hover:underline">FAQs</a></li>
              <li><Link to="/contact" className="hover:underline">Contact</Link></li>
            </ul>
          </div>

          {/* Newsletter + WhatsApp */}
          <div>
            <div className="font-semibold">Stay in touch</div>
            <p className="text-sm mt-2" style={{ color: BRAND.subtext }}>
              Festival launches & offers. ई‑mail या WhatsApp पर पाएँ।
            </p>

            <form
              className="mt-3 flex gap-2"
              onSubmit={(e) => e.preventDefault()}
              aria-label="newsletter"
            >
              <input
                className="flex-1 rounded-2xl border px-3 py-2 bg-white/5 placeholder:text-white/60"
                style={{ borderColor: BRAND.border }}
                placeholder="Your email"
                type="email"
              />
              <button
                type="submit"
                className="rounded-2xl px-4 text-sm font-semibold"
                style={{
                  color: "#0b1220",
                  backgroundImage: `linear-gradient(135deg, ${BRAND.goldFrom}, ${BRAND.goldTo})`,
                  boxShadow: "0 6px 20px rgba(0,0,0,.25)",
                }}
              >
                Subscribe
              </button>
            </form>

            <a
              href={WA("Please send me new launches & offers on WhatsApp.")}
              className="mt-3 inline-flex items-center gap-2 rounded-2xl px-3 py-2 border"
              style={{ borderColor: BRAND.border, background: "rgba(255,255,255,.05)" }}
            >
              <Sparkles size={16} /> Get updates on WhatsApp
            </a>

            <div className="text-xs mt-3" style={{ color: "rgba(255,255,255,.6)" }}>
              By subscribing you agree to our {" "}
              <Link to="/terms" className="underline">Terms</Link> & {" "}
              <Link to="/privacy" className="underline">Privacy</Link>.
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="border-t" style={{ borderColor: BRAND.border }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs flex flex-wrap items-center justify-between gap-3" style={{ color: "rgba(255,255,255,.72)" }}>
            <div>© {year} Gopal Glow • All rights reserved</div>

            <div className="flex items-center gap-3">
              <Link to="/privacy" className="hover:underline">Privacy</Link>
              <span>•</span>
              <Link to="/terms" className="hover:underline">Terms</Link>
              <span>•</span>
              <Link to="/refunds" className="hover:underline">Refunds</Link>
            </div>

            <div className="flex items-center gap-2 flex-wrap" aria-label="Payments">
              <IndianRupee size={14} />
              {payments.map((p) => (
                <span
                  key={p}
                  className="rounded-full px-2 py-1 border text-[11px]"
                  style={{ borderColor: BRAND.border, background: "rgba(255,255,255,.05)" }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
