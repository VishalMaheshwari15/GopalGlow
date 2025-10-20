import { useMemo } from "react";
import SectionTitle from "./SectionTitle";
import ProductCard from "./ProductCard";

const FALLBACK = [
  { id: "b1", name: "Royal Janmashtami Set", price: 1299, rating: 4.9, to: "/?q=JanmashtamiSet" },
  { id: "b2", name: "Meenakari Crown", price: 899, rating: 4.8, to: "/?q=MeenakariCrown" },
  { id: "b3", name: "Lotus Dress Pink", price: 749, rating: 4.7, to: "/?q=LotusDress" },
  { id: "b4", name: "Pearl Mala", price: 329, rating: 4.6, to: "/?q=PearlMala" },
];

export default function BestSellers({
  products,
  onAdd,
  heading = "Best Sellers",
  className = "",
}) {
  const list = useMemo(() => (products?.length ? products : FALLBACK), [products]);

  return (
    <section
      className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}
      aria-labelledby="best-sellers-heading"
      role="region"
    >
      {/* Header */}
      <div className="mb-5 flex items-end justify-between gap-3">
        <SectionTitle id="best-sellers-heading" title={heading} />
        {/* decorative status lights (non-interactive) */}
        <div className="hidden sm:flex items-center gap-1.5 select-none" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-gradient-to-br from-sky-200 to-sky-400 shadow-[0_0_0_1px_rgba(56,189,248,.25),0_0_12px_rgba(56,189,248,.35)]" />
          <span className="h-2 w-2 rounded-full bg-gradient-to-br from-emerald-200 to-emerald-400 shadow-[0_0_0_1px_rgba(52,211,153,.25),0_0_12px_rgba(52,211,153,.35)]" />
          <span className="h-2 w-2 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 shadow-[0_0_0_1px_rgba(251,191,36,.25),0_0_12px_rgba(251,191,36,.35)]" />
        </div>
      </div>

      {/* Grid */}
      {list.length > 0 ? (
        <ul
          role="list"
          className="
            grid gap-4 sm:gap-5 lg:gap-6
            grid-cols-2 sm:grid-cols-3 lg:grid-cols-4
          "
        >
          {list.map((p, idx) => {
            const hero =
              idx === 0
                ? // Emphasize the first card on large screens
                  "lg:col-span-2 lg:row-span-2 lg:[&>div]:h-full lg:[&>div]:flex lg:[&>div]:flex-col lg:[&>div]:justify-between"
                : "";

            return (
              <li
                key={p.id ?? idx}
                className={`
                  group relative
                  rounded-xl border border-zinc-200/70 dark:border-zinc-800
                  bg-white/60 dark:bg-zinc-900/60
                  shadow-sm hover:shadow-lg
                  transition
                  motion-safe:duration-200 motion-safe:ease-out
                  hover:-translate-y-[2px]
                  ring-1 ring-black/0 hover:ring-black/5 dark:hover:ring-white/10
                  ${hero}
                `}
              >
                {/* Optional subtle gradient halo on hover */}
                <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition motion-safe:duration-200 group-hover:opacity-100 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(56,189,248,0.10),transparent_60%)]" />
                {/* Keep your existing card API */}
                <ProductCard product={p} onAdd={onAdd} />
              </li>
            );
          })}
        </ul>
      ) : (
        <div
          role="status"
          className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 p-6 text-center text-sm text-zinc-500"
        >
          No best sellers to show right now.
        </div>
      )}
    </section>
  );
}
