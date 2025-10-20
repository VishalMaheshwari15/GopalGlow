import { BRAND } from "./brand";

export default function SectionTitle({ title, sub }) {
  return (
    <div className="mb-3">
      <h2 className="text-lg sm:text-xl font-semibold" style={{ color: BRAND.text }}>
        {title}
      </h2>
      {sub && (
        <p className="text-sm mt-0.5" style={{ color: BRAND.subtext }}>
          {sub}
        </p>
      )}
    </div>
  );
}
