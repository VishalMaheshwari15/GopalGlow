import { BRAND } from "./brand";
import { ShieldCheck, Truck, IndianRupee } from "lucide-react";

export default function USPStrip() {
  const items = [
    { icon: <ShieldCheck size={16} />, title: "Premium Quality", sub: "Zari • Stones • Hand-finish" },
    { icon: <Truck size={16} />, title: "Fast Shipping", sub: "All India delivery" },
    { icon: <IndianRupee size={16} />, title: "Easy Payments", sub: "UPI • COD • Cards" },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {items.map((u, i) => (
          <div key={i} className="rounded-2xl border p-3 sm:p-4 bg-white" style={{ borderColor: BRAND.border }}>
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 grid place-items-center rounded-full"
                style={{ background: `linear-gradient(135deg, ${BRAND.peacockFrom}22, ${BRAND.peacockTo}22)` }}
              >
                {u.icon}
              </div>
              <div>
                <div className="text-sm font-semibold" style={{ color: BRAND.text }}>{u.title}</div>
                <div className="text-xs" style={{ color: BRAND.subtext }}>{u.sub}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
