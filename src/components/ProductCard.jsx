import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import {
  ShoppingCart,
  Star,
  Heart,
  BadgePercent,
  Eye,
  Sparkles,
} from "lucide-react";
import { BRAND, currency } from "./brand";

/**
 * ProductCard Pro (Tailwind)
 * - API compatible: accepts `p` or `product`
 * - Hover: image swap (images[1]) + soft halo + lift
 * - Badges: tag, NEW, %OFF; out-of-stock overlay
 * - Price block: MRP strike, %OFF calc, compact rating
 * - Actions: View, Quick Add (btn), Wishlist heart (toggle)
 * - Variants: color swatches (read-only), size pills (first 4)
 * - UX niceties: skeleton until img load, focus-visible rings, motion-safe
 */
export default function ProductCard({ p, product, onAdd, onWishlistToggle }) {
  const item = useMemo(() => p ?? product ?? {}, [p, product]);

  const to = item.to || "#";
  const images = Array.isArray(item.images) ? item.images : item.image ? [item.image] : [];
  const cover = images[0] || item.cover || item.thumbnail;
  const hoverImg = images[1];

  const inStock = item.inStock ?? item.stock > 0 ?? true;
  const isNew = item.isNew ?? item.newArrival ?? false;
  const mrp = item.mrp ?? item.listPrice ?? null;
  const price = item.price ?? 0;

  const percentOff = useMemo(() => {
    if (!mrp || !price || mrp <= price) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
  }, [mrp, price]);

  const [loaded, setLoaded] = useState(false);
  const [wish, setWish] = useState(!!item.wishlisted);

  const handleAdd = () => {
    onAdd?.(item);
  };

  const handleWish = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setWish((w) => !w);
    onWishlistToggle?.(item, !wish);
  };

  return (
    <div
      className="
        group relative overflow-hidden rounded-2xl border bg-white shadow-sm
        transition will-change-transform
        ring-1 ring-black/0 hover:-translate-y-[2px] hover:shadow-lg hover:ring-black/5
        motion-safe:duration-200 motion-safe:ease-out
        dark:bg-zinc-900 dark:border-zinc-800 dark:hover:ring-white/10
      "
      style={{ borderColor: BRAND.border }}
    >
      {/* Media link */}
      <Link to={to} className="block relative">
        {/* Gradient hover halo */}
        <span
          className="
            pointer-events-none absolute inset-0 opacity-0
            group-hover:opacity-100 transition motion-safe:duration-200
            bg-[radial-gradient(60%_60%_at_50%_0%,rgba(56,189,248,0.10),transparent_60%)]
          "
          aria-hidden="true"
        />

        {/* Media wrapper (adaptive aspect) */}
        <div
          className="
            aspect-[4/5] sm:aspect-square lg:aspect-[5/4] w-full overflow-hidden relative
            bg-[rgba(0,0,0,.03)] dark:bg-zinc-800/40
            grid place-items-center
          "
        >
          {/* Skeleton shimmer */}
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-zinc-100 to-zinc-50 dark:from-zinc-800 dark:to-zinc-700" />
          )}

          {/* Base image */}
          {cover ? (
            <img
              src={cover}
              alt={item.name || "Product image"}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              className={`
                h-full w-full object-cover transition
                ${hoverImg ? "group-hover:opacity-0 motion-safe:duration-300" : ""}
              `}
            />
          ) : (
            <span className="text-xs select-none z-10" style={{ color: BRAND.subtext }}>
              Image
            </span>
          )}

          {/* Hover image */}
          {hoverImg && (
            <img
              src={hoverImg}
              alt=""
              loading="lazy"
              className="
                pointer-events-none absolute inset-0 h-full w-full object-cover
                opacity-0 group-hover:opacity-100 transition motion-safe:duration-300
              "
            />
          )}

          {/* OUT OF STOCK overlay */}
          {!inStock && (
            <div className="absolute inset-0 bg-black/40 text-white grid place-items-center text-xs font-semibold tracking-wide">
              OUT OF STOCK
            </div>
          )}

          {/* Top-left badges (stack) */}
          <div className="absolute left-2 top-2 z-10 flex flex-col gap-1">
            {item.tag && (
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-white shadow"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
                }}
              >
                {item.tag}
              </span>
            )}
            {isNew && (
              <span className="rounded-full bg-emerald-500/90 px-2 py-0.5 text-[10px] font-semibold text-white shadow inline-flex items-center gap-1">
                <Sparkles size={12} /> NEW
              </span>
            )}
            {percentOff > 0 && (
              <span className="rounded-full bg-rose-600/90 px-2 py-0.5 text-[10px] font-semibold text-white shadow inline-flex items-center gap-1">
                <BadgePercent size={12} /> {percentOff}% OFF
              </span>
            )}
          </div>

          {/* Wishlist button (top-right) */}
          <button
            onClick={handleWish}
            aria-label={wish ? "Remove from wishlist" : "Add to wishlist"}
            className="
              absolute right-2 top-2 z-10 inline-flex items-center justify-center
              h-8 w-8 rounded-full backdrop-blur bg-white/75 dark:bg-zinc-800/60
              text-zinc-700 dark:text-zinc-200 shadow
              hover:scale-[1.06] active:scale-[0.98]
              focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400
              transition motion-safe:duration-150
            "
          >
            <Heart size={16} className={wish ? "fill-current" : ""} />
          </button>

          {/* Quick actions (bottom-right on hover) */}
          <div
            className="
              pointer-events-none absolute bottom-2 right-2 z-10 flex gap-2 opacity-0
              group-hover:opacity-100 transition motion-safe:duration-200
            "
          >
            <Link
              to={to}
              className="
                pointer-events-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs
                bg-white/90 dark:bg-zinc-900/80 text-zinc-800 dark:text-zinc-100 shadow
                focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400
              "
            >
              <Eye size={14} />
              View
            </Link>
            {inStock && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleAdd();
                }}
                className="
                  pointer-events-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white shadow
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400
                  active:translate-y-[0.5px]
                "
                style={{
                  backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
                }}
              >
                <ShoppingCart size={14} />
                Add
              </button>
            )}
          </div>
        </div>
      </Link>

      {/* Body */}
      <div className="p-3">
        {/* Title + Rating */}
        <div className="flex items-start justify-between gap-2">
          <Link
            to={to}
            className="
              text-sm font-medium hover:underline line-clamp-2
              text-zinc-900 dark:text-zinc-100
              focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm
            "
            style={{ color: BRAND.text }}
          >
            {item.name}
          </Link>

        {/* rating compact */}
          {item.rating ? (
            <span
              className="
                flex shrink-0 items-center gap-1 rounded-full bg-zinc-50 px-2 py-0.5
                text-[10px] font-medium text-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-300
              "
              title={`${item.rating} rating`}
            >
              <Star size={12} className="opacity-90" />
              {Number(item.rating).toFixed(1)}
            </span>
          ) : null}
        </div>

        {/* Price block */}
        <div className="mt-1 flex items-center gap-2">
          <div className="text-sm font-semibold" style={{ color: BRAND.text }}>
            {currency(price)}
          </div>
          {mrp && mrp > price && (
            <>
              <div className="text-xs text-zinc-500 line-through">{currency(mrp)}</div>
              {percentOff > 0 && (
                <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  Save {percentOff}%
                </div>
              )}
            </>
          )}
        </div>

        {/* Variants preview (read-only) */}
        {(Array.isArray(item.colors) && item.colors.length > 0) ||
        (Array.isArray(item.sizes) && item.sizes.length > 0) ? (
          <div className="mt-2 flex items-center gap-3">
            {/* color dots */}
            {Array.isArray(item.colors) && item.colors.length > 0 && (
              <div className="flex items-center gap-1.5">
                {item.colors.slice(0, 5).map((c, idx) => (
                  <span
                    key={idx}
                    className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10 shadow-sm"
                    title={typeof c === "string" ? c : c?.name}
                    style={{
                      background:
                        typeof c === "string"
                          ? c
                          : c?.hex || `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
                    }}
                  />
                ))}
                {item.colors.length > 5 && (
                  <span className="text-[10px] text-zinc-500">+{item.colors.length - 5}</span>
                )}
              </div>
            )}

            {/* size pills */}
            {Array.isArray(item.sizes) && item.sizes.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {item.sizes.slice(0, 4).map((s, i) => (
                  <span
                    key={i}
                    className="
                      rounded-md border px-1.5 py-0.5 text-[10px] font-medium
                      text-zinc-600 dark:text-zinc-300
                    "
                    style={{ borderColor: BRAND.border }}
                  >
                    {typeof s === "string" ? s : s?.label}
                  </span>
                ))}
                {item.sizes.length > 4 && (
                  <span className="text-[10px] text-zinc-500">+{item.sizes.length - 4}</span>
                )}
              </div>
            )}
          </div>
        ) : null}

        {/* Bottom actions */}
        <div className="mt-3 flex gap-2">
          <Link
            to={to}
            className="
              flex-1 rounded-lg border px-3 py-1.5 text-center text-sm
              bg-gradient-to-b from-zinc-50 to-white
              hover:from-white hover:to-white
              transition motion-safe:duration-150
              focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400
              dark:from-zinc-900 dark:to-zinc-900 dark:text-zinc-100
            "
            style={{ borderColor: BRAND.border, color: BRAND.text }}
          >
            View
          </Link>

          {inStock ? (
            <button
              type="button"
              onClick={handleAdd}
              className="
                inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-semibold text-white
                transition motion-safe:duration-150
                focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400
                active:translate-y-[0.5px]
              "
              style={{
                backgroundImage: `linear-gradient(135deg, ${BRAND.peacockFrom}, ${BRAND.peacockTo})`,
              }}
              aria-label="Add to cart"
            >
              <ShoppingCart size={14} />
              Add
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="
                inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-semibold
                bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400
                cursor-not-allowed
              "
            >
              Sold out
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
