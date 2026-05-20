import { partnerBrands, type PartnerBrand } from "@/data/partners";

const partnerStyles: Record<PartnerBrand["style"], string> = {
  script: "font-serif text-3xl italic tracking-wide",
  block: "text-xl font-black uppercase tracking-tighter",
  cursive: "font-serif text-3xl font-semibold italic",
  modern: "text-lg font-light uppercase tracking-[0.35em]",
  heavy: "text-2xl font-black tracking-tight",
};

export default function BrandPartners() {
  return (
    <section className="border-y border-gray-100 bg-white py-10 lg:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-8">
        <h2 className="shrink-0 text-center text-lg font-bold text-black lg:text-left lg:text-xl">
          Our Trusted Branding Partners
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 lg:justify-end lg:gap-x-12">
          {partnerBrands.map((brand) => (
            <li
              key={brand.id}
              className={`text-gray-400 ${partnerStyles[brand.style]}`}
            >
              {brand.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
