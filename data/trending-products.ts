import type { Product } from "@/data/products";

export const trendingProducts: Product[] = [
  {
    id: "t1",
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
    id: "t2",
    title: "Silk evening wrap dress",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=480&h=560&fit=crop&q=80",
    price: 189.0,
    categories: ["womans", "cloth"],
    color: "red",
    shopCategories: ["women"],
  },
  {
    id: "t3",
    title: "Classic aviator sunglasses",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=480&h=560&fit=crop&q=80",
    price: 74.5,
    categories: ["womans"],
    color: "black",
    shopCategories: ["accessories", "women"],
  },
  {
    id: "t4",
    title: "Merino crew neck sweater",
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=480&h=560&fit=crop&q=80",
    price: 129.99,
    badge: "sale",
    categories: ["mans", "cloth"],
    color: "gray",
    shopCategories: ["men"],
  },
  {
    id: "t5",
    title: "Leather tote handbag",
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=480&h=560&fit=crop&q=80",
    price: 215.0,
    categories: ["bag", "womans"],
    color: "brown",
    shopCategories: ["bag", "women"],
  },
  {
    id: "t6",
    title: "Retro high-top sneakers",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=480&h=560&fit=crop&q=80",
    price: 110.0,
    badge: "hot",
    categories: ["shoe"],
    color: "green",
    shopCategories: ["shoe"],
  },
  {
    id: "t7",
    title: "Linen blend summer shirt",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=480&h=560&fit=crop&q=80",
    price: 68.99,
    categories: ["mans", "cloth"],
    color: "green",
    shopCategories: ["men"],
  },
  {
    id: "t8",
    title: "Structured wool blazer",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=480&h=560&fit=crop&q=80",
    price: 245.0,
    originalPrice: 299.0,
    badge: "sale",
    categories: ["womans", "cloth"],
    color: "black",
    shopCategories: ["women", "denim"],
  },
  {
    id: "t9",
    title: "Canvas weekender duffel",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=480&h=560&fit=crop&q=80",
    price: 156.75,
    categories: ["bag", "mans"],
    color: "brown",
    shopCategories: ["bag", "men"],
  },
  {
    id: "t10",
    title: "Performance running shoe",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=480&h=560&fit=crop&q=80",
    price: 142.0,
    categories: ["shoe", "mans"],
    color: "black",
    shopCategories: ["shoe", "men"],
  },
  {
    id: "t11",
    title: "Ribbed knit midi skirt",
    image:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=480&h=560&fit=crop&q=80",
    price: 92.5,
    categories: ["womans", "cloth"],
    color: "red",
    shopCategories: ["women"],
  },
  {
    id: "t12",
    title: "Quilted puffer jacket",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=480&h=560&fit=crop&q=80",
    price: 310.0,
    badge: "hot",
    categories: ["cloth", "womans"],
    color: "gray",
    shopCategories: ["women"],
  },
];

export const TRENDING_SLIDE_SIZE = 3;

export function getTrendingSlides(products: Product[]): Product[][] {
  const slides: Product[][] = [];
  for (let i = 0; i < products.length; i += TRENDING_SLIDE_SIZE) {
    slides.push(products.slice(i, i + TRENDING_SLIDE_SIZE));
  }
  return slides;
}
