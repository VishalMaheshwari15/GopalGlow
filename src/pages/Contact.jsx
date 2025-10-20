// src/pages/Contact.jsx — ADVANCED PREMIUM DESIGN
// Peacock gradient + gold accents, rich layout, embedded map, quick actions
// Uses BRAND + WA from ../brand. All client‑side only.

import { useMemo, useRef, useState } from "react";
import { BRAND, WA } from "../brand";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Send,
  Clock,
  ShieldCheck,
  Sparkles,
  Copy,
  Check,
  Info,
  ChevronRight,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", topic: "Order", message: "" });
  const [copied, setCopied] = useState("");
  const phoneClean = form.phone.replace(/\s/g, "");

  const isValid = useMemo(() => {
    if (!form.name.trim()) return false;
    if (!/^\+?\d{7,15}$/.test(phoneClean)) return false;
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return false;
    if (!form.message.trim()) return false;
    return true;
  }, [form, phoneClean]);

  const handle = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const toWhatsApp = () => {
    const text = [
      `Contact Topic: ${form.topic}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.location.href = WA(text);
  };

  const toEmail = () => {
    const subject = encodeURIComponent(`[${form.topic}] Message from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || "-"}\n\n${form.message}`
    );
    window.location.href = `mailto:hello@gopalglow.in?subject=${subject}&body=${body}`;
  };

  const quickSet = (topic, msg) => () => setForm((f) => ({ ...f, topic, message: f.message || msg }));

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 1500);
    } catch {}
  };

  return (
    <main id="main" className="min-h-screen" style={{ background: "linear-gradient(180deg,#ffffff,#f7fbff)" }}>
      {/* Hero */}
      <header className="border-b" style={{ borderColor: BRAND.border }}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs" style={{ border: `1px solid ${BRAND.border}`, background: `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)` }}>
            <Sparkles size={14} /> We usually reply within <b className="ml-1">15–30 mins</b>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2" style={{ color: BRAND.text }}>
            Contact <span style={{ color: BRAND.gold }}>Gopal Glow</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base" style={{ color: BRAND.subtext }}>
            Orders, sizing, custom sets or bulk—ping us. Business hours: Mon–Sat, 10:00–19:00 IST.
          </p>

          {/* Stats strip */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Stat icon={<Clock size={14} />} label="Avg. response" value="< 30 min" />
            <Stat icon={<ShieldCheck size={14} />} label="Secure support" value="Verified" />
            <Stat icon={<MessageSquare size={14} />} label="WhatsApp" value="Preferred" />
            <Stat icon={<Mail size={14} />} label="Email" value="24×7 inbox" />
          </div>
        </section>
      </header>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-8">
        {/* Form card */}
        <div className="rounded-2xl p-6 sm:p-8 shadow-sm" style={{ border: `1px solid ${BRAND.border}`, background: "#fff" }}>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name" required>
              <input
                className="w-full rounded-lg px-3 py-2 border focus:outline-none focus:ring"
                style={{ borderColor: BRAND.border }}
                placeholder="Your name"
                value={form.name}
                onChange={handle("name")}
              />
            </Field>

            <Field label="Phone (WhatsApp preferred)" required help="Include country code e.g. +91">
              <input
                className="w-full rounded-lg px-3 py-2 border focus:outline-none focus:ring"
                style={{ borderColor: BRAND.border }}
                placeholder="+91 98XXXXXXX"
                value={form.phone}
                onChange={handle("phone")}
              />
            </Field>

            <Field label="Email (optional)">
              <input
                className="w-full rounded-lg px-3 py-2 border focus:outline-none focus:ring"
                style={{ borderColor: BRAND.border }}
                placeholder="you@example.com"
                value={form.email}
                onChange={handle("email")}
              />
            </Field>

            <Field label="Topic">
              <select
                className="w-full rounded-lg px-3 py-2 border bg-white focus:outline-none focus:ring"
                style={{ borderColor: BRAND.border }}
                value={form.topic}
                onChange={handle("topic")}
              >
                <option>Order</option>
                <option>Size/fit</option>
                <option>Custom set</option>
                <option>Bulk/wholesale</option>
                <option>Other</option>
              </select>
            </Field>
          </div>

          <Field label="Message" required className="mt-4">
            <textarea
              className="w-full rounded-lg px-3 py-2 border min-h-[140px] focus:outline-none focus:ring"
              style={{ borderColor: BRAND.border }}
              placeholder="Tell us what you need…"
              value={form.message}
              onChange={handle("message")}
            />
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              <QuickChip onClick={quickSet("Order", "I want to place an order for…")}>Order</QuickChip>
              <QuickChip onClick={quickSet("Size/fit", "Need help choosing size for idol height … cm")}>Size/fit</QuickChip>
              <QuickChip onClick={quickSet("Custom set", "Looking for a custom color/pattern: …")}>Custom set</QuickChip>
              <QuickChip onClick={quickSet("Bulk/wholesale", "Quantity … pieces. Share best rate & timeline.")}>Bulk</QuickChip>
            </div>
          </Field>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              disabled={!isValid}
              onClick={toWhatsApp}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50"
              style={{ color: "#fff", backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}
            >
              <MessageSquare size={16} /> Send on WhatsApp
            </button>
            <button
              disabled={!isValid}
              onClick={toEmail}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold border disabled:opacity-50"
              style={{ borderColor: BRAND.border, background: "#fafafa" }}
            >
              <Send size={16} /> Send via Email
            </button>
          </div>

          <p className="mt-3 text-xs" style={{ color: BRAND.subtext }}>
            By messaging us, you agree to be contacted regarding your query.
          </p>
        </div>

        {/* Info + Map column */}
        <div className="space-y-4">
          <InfoCard
            icon={<Phone size={18} />}
            title="Call / WhatsApp"
            line1={
              <span className="inline-flex items-center gap-2">
                <a className="underline" href="tel:+919999999999">+91 99999 99999</a>
                <CopyBtn copied={copied === "phone"} onClick={() => copy("+919999999999", "phone")} />
              </span>
            }
            line2={<a className="underline" href={WA("Hello! I have a question.")}>Chat on WhatsApp</a>}
          />

          <InfoCard
            icon={<Mail size={18} />}
            title="Email"
            line1={
              <span className="inline-flex items-center gap-2">
                <a className="underline" href="mailto:hello@gopalglow.in">hello@gopalglow.in</a>
                <CopyBtn copied={copied === "mail"} onClick={() => copy("hello@gopalglow.in", "mail")} />
              </span>
            }
            line2="Mon–Sat, 10:00–19:00 IST"
          />

          <InfoCard
            icon={<MapPin size={18} />}
            title="Address"
            line1="Gopal Glow, Surat, Gujarat, India"
            line2={<a className="underline" href="https://maps.google.com/?q=Gopal Glow Surat" target="_blank" rel="noreferrer">Open in Maps</a>}
          />

          {/* Embedded Map */}
          <div className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${BRAND.border}` }}>
            <div className="h-56 w-full">
              <iframe
                title="Gopal Glow Location"
                src="https://www.google.com/maps?q=Gopal%20Glow%20Surat&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="px-4 py-3 bg-white flex items-center justify-between">
              <div className="text-xs" style={{ color: BRAND.subtext }}>Tap to navigate in Google Maps</div>
              <a
                className="text-xs font-semibold inline-flex items-center gap-1"
                href="https://maps.google.com/?q=Gopal Glow Surat"
                target="_blank"
                rel="noreferrer"
                style={{ color: BRAND.text }}
              >
                Directions <ChevronRight size={14} />
              </a>
            </div>
          </div>

          <SmallNote />
        </div>
      </section>

      {/* Floating WhatsApp CTA */}
      <a
        href={WA("Hi GG! I need help with …")}
        className="fixed bottom-5 right-5 rounded-full shadow-xl px-4 py-2 inline-flex items-center gap-2"
        style={{ color: "#fff", backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare size={16} /> Chat now
      </a>
    </main>
  );
}

/*****************
 * Building blocks
 *****************/
function Field({ label, required, help, children, className }) {
  return (
    <label className={className}>
      <div className="text-sm font-medium flex items-center gap-1">
        <span>{label}</span>
        {required && <span className="text-red-500">*</span>}
      </div>
      {help && (
        <div className="text-[11px] mt-0.5" style={{ color: BRAND.subtext }}>{help}</div>
      )}
      <div className="mt-1">{children}</div>
    </label>
  );
}

function InfoCard({ icon, title, line1, line2 }) {
  return (
    <div className="rounded-2xl p-5 bg-white" style={{ border: `1px solid ${BRAND.border}` }}>
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 grid place-items-center rounded-xl"
          style={{ background: `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)` }}
        >
          {icon}
        </div>
        <div className="font-semibold" style={{ color: BRAND.text }}>{title}</div>
      </div>
      <div className="mt-2 text-sm" style={{ color: BRAND.text }}>{line1}</div>
      <div className="text-xs" style={{ color: BRAND.subtext }}>{line2}</div>
    </div>
  );
}

function QuickChip({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="rounded-full px-2.5 py-1 border text-xs"
      style={{ borderColor: BRAND.border, background: "#fafafa", color: BRAND.text }}
    >
      {children}
    </button>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="rounded-2xl border bg-white p-3" style={{ borderColor: BRAND.border, boxShadow: "0 1px 2px rgba(0,0,0,.06)" }}>
      <div className="text-[11px]" style={{ color: BRAND.subtext }}>{label}</div>
      <div className="mt-1 flex items-center gap-2">
        <div className="grid place-items-center w-7 h-7 rounded-lg" style={{ background: `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)` }}>{icon}</div>
        <div className="text-sm font-semibold" style={{ color: BRAND.text }}>{value}</div>
      </div>
    </div>
  );
}

function CopyBtn({ onClick, copied }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded border px-2 py-1 text-[11px]"
      style={{ borderColor: BRAND.border, background: "#fff", color: BRAND.text }}
      aria-label="Copy"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? "Copied" : "Copy"}
    </button>
  );
}

function SmallNote() {
  return (
    <div className="rounded-2xl p-4 bg-white" style={{ border: `1px solid ${BRAND.border}` }}>
      <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: BRAND.text }}>
        <Info size={16} /> Helpful tips
      </div>
      <ul className="text-xs mt-1 list-disc list-inside" style={{ color: BRAND.subtext }}>
        <li>For size help, share idol height & chest width for perfect fit.</li>
        <li>Bulk/custom: mention quantity, delivery pin, and deadline.</li>
        <li>WhatsApp is fastest for images, color swatches & quick confirmations.</li>
      </ul>
    </div>
  );
}
