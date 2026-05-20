import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";

function LeafDecoration({ className }: { className?: string }) {
  return (
    <svg
      className={`hero-leaf-outline pointer-events-none absolute ${className ?? ""}`}
      viewBox="0 0 120 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.75"
      aria-hidden
    >
      <path d="M60 8 C38 28 18 58 28 88 C33 104 48 118 60 148 C72 118 87 104 92 88 C102 58 82 28 60 8Z" />
      <path d="M44 38 Q28 54 33 74" />
      <path d="M76 38 Q92 54 87 74" />
      <path d="M60 48 L60 128" />
      <path d="M48 62 Q60 72 72 62" />
    </svg>
  );
}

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

export default function Hero() {
  return (
    <section className="hero-section relative min-h-[580px] overflow-hidden lg:min-h-[560px]">
      {/* Right 50% background — local palm leaves */}
      <div className="hero-bg-panel relative" aria-hidden>
        <Image
          src="/images/back.jpg"
          alt=""
          fill
          sizes="50vw"
          className="object-cover object-center"
          priority
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative flex min-h-[520px] flex-col justify-center py-10 lg:min-h-[560px] lg:py-14">
          <LeafDecoration className="left-0 top-6 h-32 w-24 -translate-x-2 opacity-80" />
          <LeafDecoration className="bottom-16 left-4 h-40 w-28 rotate-12 opacity-70" />
          <LeafDecoration className="left-[8%] top-[38%] h-24 w-20 -rotate-6 opacity-50 max-lg:hidden" />

          <div className="relative z-20 w-full max-w-xl lg:w-[42%] lg:max-w-none lg:pr-6">
            <p className="mb-2 text-[13px] font-semibold tracking-wide text-hero-red">
              New Arrival!
            </p>
            <h1 className="text-[2.75rem] font-bold uppercase leading-[1.05] tracking-tight text-black sm:text-5xl lg:text-[3.5rem] xl:text-[3.75rem]">
              Summer
              <br />
              Collection
            </h1>
            <p className="mt-1 text-[3.25rem] font-bold leading-none text-hero-red sm:text-6xl lg:text-7xl">
              -50%
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-flex items-center gap-2.5 bg-black px-9 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-90"
            >
              <ShopBagIcon />
              Shop Now
            </Link>
          </div>
        </div>
      </div>

      {/* Centered slider — overlaps text & background */}
      <HeroSlider />
    </section>
  );
}
