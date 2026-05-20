export interface CollectionBanner {
  id: string;
  eyebrow: string;
  title: string;
  href: string;
  image: string;
  imageAlt: string;
}

export const collectionBanners: CollectionBanner[] = [
  {
    id: "womans",
    eyebrow: "New Collection",
    title: "SHOP WOMANS",
    href: "/shop",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=560&h=480&fit=crop&q=80",
    imageAlt: "Woman in teddy coat and floral dress with handbag",
  },
  {
    id: "mans",
    eyebrow: "New Collection",
    title: "SHOP MANS",
    href: "/shop",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=560&h=480&fit=crop&q=80",
    imageAlt: "Man in striped button-down shirt",
  },
];
