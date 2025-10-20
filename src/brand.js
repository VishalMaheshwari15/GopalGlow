// Central place for brand colors + WhatsApp helper
export const BRAND = {
  bg: "#ffffff",
  border: "#e5e7eb",
  text: "#111827",
  subtext: "#6b7280",
  peacockFrom: "#0ea5e9", // sky-500
  peacockTo: "#22c55e",   // green-500
  gold: "#f59e0b",
};

export const WA = (
  t = "Jai Shree Krishna! Need help with Laddu Gopal dress/jewelry."
) => `https://wa.me/919999999999?text=${encodeURIComponent(t)}`;
