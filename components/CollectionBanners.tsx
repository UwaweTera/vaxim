import Image from "next/image";
import Link from "next/link";
import { collectionBanners } from "@/data/collection-banners";

function ShopBagIcon() {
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
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export default function CollectionBanners() {
  return (
    <section className="bg-white py-10 lg:py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-2 lg:px-8">
        {collectionBanners.map((banner) => (
          <div
            key={banner.id}
            className="flex min-h-[220px] overflow-hidden bg-gray-100 sm:min-h-[260px]"
          >
            <div className="relative w-[42%] shrink-0 sm:w-[45%]">
              <Image
                src={banner.image}
                alt={banner.imageAlt}
                fill
                sizes="(max-width: 768px) 45vw, 25vw"
                className="object-cover object-center"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center px-6 py-8 sm:px-8">
              <p className="text-sm font-medium text-accent">{banner.eyebrow}</p>
              <h3 className="mt-2 text-xl font-bold uppercase tracking-wide text-black sm:text-2xl lg:text-[1.65rem]">
                {banner.title}
              </h3>
              <Link
                href={banner.href}
                className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold uppercase tracking-wide text-black underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                <ShopBagIcon />
                Shop Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
