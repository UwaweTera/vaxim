import type { ProductColor, ShopSidebarCategory } from "@/data/products";

export const shopSidebarCategories: {
  id: ShopSidebarCategory | "all";
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "accessories", label: "Accessories" },
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "shoe", label: "Shoe" },
  { id: "bag", label: "Bag" },
  { id: "denim", label: "Denim" },
];

export const shopColors: { id: ProductColor; label: string; hex: string }[] = [
  { id: "gray", label: "Gray", hex: "#9ca3af" },
  { id: "green", label: "Green", hex: "#22c55e" },
  { id: "red", label: "Red", hex: "#ef4444" },
  { id: "black", label: "Black", hex: "#111827" },
  { id: "brown", label: "Brown", hex: "#92400e" },
];

export const sortOptions = [
  { id: "default", label: "Default" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name-asc", label: "Name: A-Z" },
] as const;

export type SortOptionId = (typeof sortOptions)[number]["id"];

export const PRICE_MIN = 0;
export const PRICE_MAX = 1000;
export const DEFAULT_PRICE_RANGE = { min: 0, max: 1000 };

/** Product IDs shown in sidebar “Our Best Sellers” */
export const bestSellerIds = ["8", "2", "9"];
