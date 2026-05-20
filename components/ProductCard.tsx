import Image from "next/image";
import type { Product, ProductBadge } from "@/data/products";

const badgeStyles: Record<
  ProductBadge,
  { label: string; className: string; position: string }
> = {
  "out-of-stock": {
    label: "Out of Stock",
    className: "bg-red-600 text-white",
    position: "left-0 top-0",
  },
  sale: {
    label: "SALE",
    className: "bg-cyan-600 text-white",
    position: "left-0 top-0",
  },
  hot: {
    label: "HOT",
    className: "bg-green-600 text-white",
    position: "right-0 top-0",
  },
};

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function QuickViewIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
      <path d="M11 8v6M8 11h6" />
    </svg>
  );
}

function CompareIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M16 3h5v5" />
      <path d="M8 3H3v5" />
      <path d="M21 16v5h-5" />
      <path d="M3 16v5h5" />
      <path d="m21 3-9 9" />
      <path d="m3 21 9-9" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function formatPrice(value: number) {
  return `$${value.toFixed(2)}`;
}

export default function ProductCard({ product }: { product: Product }) {
  const badge = product.badge ? badgeStyles[product.badge] : null;
  const onSale = product.originalPrice != null;

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-gray-100">
        <div className="relative aspect-[4/5] w-full">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {badge && (
          <span
            className={`absolute ${badge.position} z-10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${badge.className}`}
          >
            {badge.label}
          </span>
        )}

        <div className="absolute right-3 top-3 z-10 flex flex-col gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center bg-black text-white transition-opacity hover:opacity-80"
            aria-label={`Quick view ${product.title}`}
          >
            <QuickViewIcon />
          </button>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center bg-black text-white transition-opacity hover:opacity-80"
            aria-label={`Compare ${product.title}`}
          >
            <CompareIcon />
          </button>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center bg-black text-white transition-opacity hover:opacity-80"
            aria-label={`Add ${product.title} to wishlist`}
          >
            <HeartIcon />
          </button>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-[15px] font-semibold leading-snug text-black">
            {product.title}
          </h3>
          <div className="shrink-0 text-right">
            {onSale && (
              <p className="text-sm font-medium text-red-600 line-through">
                {formatPrice(product.originalPrice!)}
              </p>
            )}
            <p
              className={`font-medium text-gray-800 ${onSale ? "text-[15px]" : "text-[15px]"}`}
            >
              {formatPrice(product.price)}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="mt-2 inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-black"
        >
          Add to cart
          <CartIcon />
        </button>
      </div>
    </article>
  );
}
