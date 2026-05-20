export type ProductBadge = "out-of-stock" | "sale" | "hot";

export type ProductCategory =
  | "mans"
  | "womans"
  | "cloth"
  | "bag"
  | "shoe";

export type ProductColor = "gray" | "green" | "red" | "black" | "brown";

export type ShopSidebarCategory =
  | "accessories"
  | "men"
  | "women"
  | "shoe"
  | "bag"
  | "denim";

export interface Product {
  id: string;
  title: string;
  image: string;
  price: number;
  originalPrice?: number;
  badge?: ProductBadge;
  categories: ProductCategory[];
  color: ProductColor;
  shopCategories: ShopSidebarCategory[];
}

export const productCategories = [
  { id: "all", label: "ALL" },
  { id: "mans", label: "MANS" },
  { id: "womans", label: "WOMANS" },
  { id: "cloth", label: "CLOTH" },
  { id: "bag", label: "BAG" },
  { id: "shoe", label: "SHOE" },
] as const;

export type FilterCategory = (typeof productCategories)[number]["id"];

export const products: Product[] = [
  {
    id: "1",
    title: "Trendy woman black blazer",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=480&h=560&fit=crop&q=80",
    price: 200.99,
    originalPrice: 241.99,
    badge: "out-of-stock",
    categories: ["womans", "cloth"],
    color: "black",
    shopCategories: ["women", "denim"],
  },
  {
    id: "2",
    title: "Straight-fit stretch golf pant",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=480&h=560&fit=crop&q=80",
    price: 150.66,
    categories: ["mans", "cloth"],
    color: "gray",
    shopCategories: ["men", "denim"],
  },
  {
    id: "3",
    title: "Comfort man black hoodie",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=480&h=560&fit=crop&q=80",
    price: 150.99,
    categories: ["mans", "cloth"],
    color: "black",
    shopCategories: ["men"],
  },
  {
    id: "4",
    title: "Long-sleeve dress shirt",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=480&h=560&fit=crop&q=80",
    price: 200.99,
    originalPrice: 299.99,
    badge: "sale",
    categories: ["mans", "cloth"],
    color: "green",
    shopCategories: ["men", "accessories"],
  },
  {
    id: "5",
    title: "Ripple junction play station",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=480&h=560&fit=crop&q=80",
    price: 541.33,
    categories: ["cloth", "mans"],
    color: "red",
    shopCategories: ["men", "accessories"],
  },
  {
    id: "6",
    title: "Pullover ecosmart hooded",
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=480&h=560&fit=crop&q=80",
    price: 399.99,
    originalPrice: 421.99,
    badge: "hot",
    categories: ["womans", "cloth"],
    color: "gray",
    shopCategories: ["women"],
  },
  {
    id: "7",
    title: "Arctix womens essential",
    image:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=480&h=560&fit=crop&q=80",
    price: 289.0,
    badge: "hot",
    categories: ["womans", "cloth"],
    color: "green",
    shopCategories: ["women", "accessories"],
  },
  {
    id: "8",
    title: "Cheeky woman leather jacket",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=480&h=560&fit=crop&q=80",
    price: 178.5,
    originalPrice: 220.0,
    badge: "sale",
    categories: ["bag", "womans"],
    color: "brown",
    shopCategories: ["women", "bag", "accessories"],
  },
  {
    id: "9",
    title: "Urban runner sneakers",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=480&h=560&fit=crop&q=80",
    price: 129.99,
    categories: ["shoe", "mans"],
    color: "black",
    shopCategories: ["shoe", "men"],
  },
  {
    id: "10",
    title: "Minimal white canvas sneaker",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=480&h=560&fit=crop&q=80",
    price: 95.0,
    originalPrice: 120.0,
    badge: "sale",
    categories: ["shoe", "womans"],
    color: "gray",
    shopCategories: ["shoe", "women"],
  },
  {
    id: "11",
    title: "Wool blend winter overcoat",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=480&h=560&fit=crop&q=80",
    price: 320.0,
    categories: ["womans", "cloth"],
    color: "brown",
    shopCategories: ["women"],
  },
  {
    id: "12",
    title: "Slim fit chino trousers",
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=480&h=560&fit=crop&q=80",
    price: 88.75,
    badge: "out-of-stock",
    categories: ["mans", "cloth"],
    color: "green",
    shopCategories: ["men", "denim"],
  },
];
