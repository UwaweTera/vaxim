import Link from "next/link";

const SHOP_HREF = "/shop";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "SHOP", href: SHOP_HREF },
  { label: "MEN", href: SHOP_HREF },
  { label: "WOMEN", href: SHOP_HREF },
];

function SearchIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-gray-500"
      aria-hidden
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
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

function Badge({ count }: { count: number }) {
  return (
    <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
      {count}
    </span>
  );
}

export default function Header() {
  return (
    <header className="border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-5 lg:px-8">
        <Link
          href="/"
          className="shrink-0 text-2xl font-bold tracking-tight text-black"
        >
          Vaxim
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-8 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium tracking-wide text-gray-800 transition-colors hover:text-black"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <div className="relative hidden sm:block">
            <input
              type="search"
              placeholder="Search for products"
              className="w-52 rounded-sm border border-gray-200 bg-gray-50 py-2 pl-3 pr-10 text-sm text-gray-700 placeholder:text-gray-400 focus:border-gray-300 focus:outline-none lg:w-60"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
              <SearchIcon />
            </span>
          </div>

          <button
            type="button"
            className="text-gray-800 transition-colors hover:text-black"
            aria-label="Account"
          >
            <UserIcon />
          </button>

          <button
            type="button"
            className="relative text-gray-800 transition-colors hover:text-black"
            aria-label="Wishlist"
          >
            <HeartIcon />
            <Badge count={0} />
          </button>

          <button
            type="button"
            className="relative text-gray-800 transition-colors hover:text-black"
            aria-label="Cart"
          >
            <BagIcon />
            <Badge count={0} />
          </button>
        </div>
      </div>
    </header>
  );
}
