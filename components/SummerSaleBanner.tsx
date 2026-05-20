import Image from "next/image";
import Link from "next/link";

const SUMMER_IMAGE =
  "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=960&h=720&fit=crop&q=80";

function ShopBagIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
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

export default function SummerSaleBanner() {
  return (
    <section className="bg-white">
      <div className="grid min-h-[420px] grid-cols-1 lg:grid-cols-2 lg:min-h-[480px]">
        <div className="relative min-h-[320px] lg:min-h-full">
          <Image
            src={SUMMER_IMAGE}
            alt="Summer sale — woman enjoying sunny day outdoors"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        <div className="flex items-center justify-center bg-black px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
          <div className="w-full max-w-md">
            <h2 className="text-2xl font-bold uppercase leading-tight tracking-wide text-white sm:text-3xl">
              Summer Sale{" "}
              <span className="mt-1 block text-4xl font-bold sm:text-5xl lg:text-6xl">
                50% OFF
              </span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam sed do eiusmod.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-2.5 bg-white px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-black transition-opacity hover:opacity-90"
            >
              <ShopBagIcon />
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
