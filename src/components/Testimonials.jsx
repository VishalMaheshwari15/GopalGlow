import SectionTitle from "./SectionTitle";
import { Star } from "lucide-react";
import { BRAND } from "./brand";

const FALLBACK = [
  { name: "Aarti S.", text: "Designs divine! Size guide accurate, fabric bahut soft.", rating: 5 },
  { name: "Rohit P.", text: "2 din me mil gaya — packaging premium, product awesome!", rating: 5 },
  { name: "Meera G.", text: "Colors wahi jo photos me. Value for money.", rating: 4.5 },
];

export default function Testimonials({ items }) {
  const list = items?.length ? items : FALLBACK;
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
      <SectionTitle title="What devotees say" sub="Real reviews from our community" />
      <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
        {list.map((t, idx) => (
          <div key={idx} className="rounded-2xl border p-4 bg-white" style={{ borderColor: BRAND.border }}>
            <div className="flex items-center gap-2 text-amber-500">
              {new Array(Math.round(t.rating)).fill(0).map((_, i) => <Star key={i} size={14} />)}
            </div>
            <p className="mt-2 text-sm" style={{ color: BRAND.text }}>“{t.text}”</p>
            <div className="mt-2 text-xs" style={{ color: BRAND.subtext }}>— {t.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
