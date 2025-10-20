// src/pages/Auth.jsx — Login & Sign Up (premium UI)
// - Single page with tabs: Login / Sign Up
// - Local validation, show/hide password, OTP stub, Demo Login
// - Persists user in localStorage `gg_user` (same as Profile)
// - Peacock → green gradient accents + gold highlights

import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Phone, User, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";

const BRAND = {
  peacockFrom: "#0ea5e9",
  peacockTo: "#22c55e",
  gold: "#f59e0b",
  ink: "#0f172a",
  mute: "#64748b",
  border: "#e5e7eb",
  bg: "#ffffff",
};

const SKEY_USER = "gg_user";

export default function Auth() {
  const [tab, setTab] = useState("login");
  return (
    <main id="main" className="min-h-screen grid place-items-center" style={{ background: "linear-gradient(180deg,#ffffff,#f6fbff)" }}>
      <div className="w-[92vw] max-w-2xl">
        {/* Header card */}
        <div className="rounded-2xl border bg-white p-5 sm:p-6 mb-3" style={{ borderColor: BRAND.border }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-base sm:text-lg font-semibold" style={{ color: BRAND.ink }}>Welcome to Gopal Glow</div>
              <div className="text-xs sm:text-sm mt-0.5" style={{ color: BRAND.mute }}>Login or create your account to track orders, save wishlist, and get festive offers.</div>
            </div>
            <div className="hidden sm:block rounded-xl px-3 py-1.5 text-xs font-semibold" style={{ color: "#111", background: `linear-gradient(135deg, ${BRAND.gold}, #fde68a)` }}>
              <ShieldCheck className="inline mr-1" size={14} /> Secure
            </div>
          </div>
        </div>

        {/* Auth card */}
        <div className="rounded-2xl border bg-white p-4 sm:p-6" style={{ borderColor: BRAND.border }}>
          {/* Tabs */}
          <div className="flex items-center gap-2 mb-4">
            {[
              { id: "login", label: "Login" },
              { id: "signup", label: "Sign Up" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  border: `1px solid ${BRAND.border}`,
                  color: tab === t.id ? "#0b3d2c" : BRAND.ink,
                  background: tab === t.id ? `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)` : "#fafafa",
                }}
                aria-current={tab === t.id ? "page" : undefined}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "login" ? <LoginForm switchToSignUp={() => setTab("signup")} /> : <SignupForm switchToLogin={() => setTab("login")} />}
        </div>

        {/* Footer tiny perks */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
          <Perk label="Fast checkout" />
          <Perk label="Order tracking" />
          <Perk label="Wishlist sync" />
          <Perk label="Festive offers" />
        </div>
      </div>
    </main>
  );
}

function LoginForm({ switchToSignUp }) {
  const nav = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const isValid = useMemo(() => {
    if (!form.email || !/^([^\s@]+)@([^\s@]+)\.[^\s@]+$/.test(form.email)) return false;
    if (!form.password || form.password.length < 6) return false;
    return true;
  }, [form]);

  const handle = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const login = async () => {
    if (!isValid) return;
    setLoading(true);
    await wait(400);
    // Demo only: create user if not exists
    const existing = loadUser();
    const user = existing || { id: Date.now(), name: form.email.split("@")[0], email: form.email, phone: "" };
    persistUser(user);
    nav("/account", { replace: true });
  };

  const demo = async () => {
    setLoading(true);
    await wait(200);
    persistUser({ id: 1, name: "GG Devotee", email: "user@example.com", phone: "9999999999" });
    nav("/account", { replace: true });
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <Field label="Email" icon={<Mail size={14} />}>
        <input className="w-full rounded-lg px-3 py-2 border" style={{ borderColor: BRAND.border }} placeholder="you@example.com" value={form.email} onChange={handle("email")} />
      </Field>

      <Field label="Password" icon={<Lock size={14} />} className="mt-3">
        <div className="relative">
          <input type={showPw ? "text" : "password"} className="w-full rounded-lg px-3 py-2 border pr-10" style={{ borderColor: BRAND.border }} placeholder="••••••" value={form.password} onChange={handle("password")} />
          <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded">
            {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </Field>

      <div className="mt-3 flex items-center justify-between text-xs" style={{ color: BRAND.mute }}>
        <button type="button" onClick={switchToSignUp} className="underline">New here? Create account</button>
        <button type="button" className="underline">Forgot password?</button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button disabled={!isValid || loading} onClick={login} className="rounded-xl px-3 py-2 text-sm font-semibold" style={{ color: "#fff", background: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>
          {loading ? "Signing in…" : "Login"}
        </button>
        <button disabled={loading} onClick={demo} type="button" className="rounded-xl px-3 py-2 text-sm font-semibold" style={{ border: `1px solid ${BRAND.border}`, background: "#fff", color: BRAND.ink }}>
          Demo Login
        </button>
      </div>
    </form>
  );
}

function SignupForm({ switchToLogin }) {
  const nav = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const isValid = useMemo(() => {
    if (!form.name.trim()) return false;
    if (!/^\+?\d{7,15}$/.test(form.phone.replace(/\s/g, ""))) return false;
    if (!/^([^\s@]+)@([^\s@]+)\.[^\s@]+$/.test(form.email)) return false;
    if (form.password.length < 6) return false;
    return true;
  }, [form]);

  const handle = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const signup = async () => {
    if (!isValid) return;
    setLoading(true);
    await wait(500);
    const user = { id: Date.now(), name: form.name, email: form.email, phone: form.phone };
    persistUser(user);
    nav("/account", { replace: true });
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="Full Name" icon={<User size={14} />}> <input className="w-full rounded-lg px-3 py-2 border" style={{ borderColor: BRAND.border }} placeholder="Your name" value={form.name} onChange={handle("name")} /> </Field>
        <Field label="Phone (WhatsApp)" icon={<Phone size={14} />}> <input className="w-full rounded-lg px-3 py-2 border" style={{ borderColor: BRAND.border }} placeholder="+91 98XXXXXXX" value={form.phone} onChange={handle("phone")} /> </Field>
      </div>
      <div className="grid sm:grid-cols-2 gap-3 mt-3">
        <Field label="Email" icon={<Mail size={14} />}> <input className="w-full rounded-lg px-3 py-2 border" style={{ borderColor: BRAND.border }} placeholder="you@example.com" value={form.email} onChange={handle("email")} /> </Field>
        <Field label="Password" icon={<Lock size={14} />}> 
          <div className="relative">
            <input type={showPw ? "text" : "password"} className="w-full rounded-lg px-3 py-2 border pr-10" style={{ borderColor: BRAND.border }} placeholder="Min 6 characters" value={form.password} onChange={handle("password")} />
            <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded">{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</button>
          </div>
        </Field>
      </div>

      {/* Policy */}
      <div className="text-[11px] mt-3" style={{ color: BRAND.mute }}>
        By creating an account, you agree to our <Link to="/privacy" className="underline">Privacy Policy</Link> & <Link to="/terms" className="underline">Terms</Link>.
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button disabled={!isValid || loading} onClick={signup} className="rounded-xl px-3 py-2 text-sm font-semibold" style={{ color: "#fff", background: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})` }}>
          {loading ? "Creating…" : "Create Account"}
        </button>
        <button type="button" onClick={switchToLogin} className="rounded-xl px-3 py-2 text-sm font-semibold" style={{ border: `1px solid ${BRAND.border}`, background: "#fff", color: BRAND.ink }}>
          Have an account? Login
        </button>
      </div>
    </form>
  );
}

/*****************
 * Small blocks
 *****************/
function Field({ label, icon, children, className }) {
  return (
    <label className={className}>
      <div className="text-[11px] mb-1 flex items-center gap-1" style={{ color: BRAND.mute }}>
        {icon} <span>{label}</span>
      </div>
      <div>{children}</div>
    </label>
  );
}

function Perk({ label }) {
  return (
    <div className="rounded-xl border bg-white px-3 py-2 text-center text-xs" style={{ borderColor: BRAND.border }}>
      <CheckCircle2 className="inline mr-1" size={14} /> {label}
    </div>
  );
}

/*****************
 * Storage helpers (demo)
 *****************/
function loadUser() {
  try { const raw = localStorage.getItem(SKEY_USER); return raw ? JSON.parse(raw) : null; } catch { return null; }
}
function persistUser(u) {
  try { localStorage.setItem(SKEY_USER, JSON.stringify(u)); } catch {}
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
