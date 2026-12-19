export type StoreProduct = {
  id: string; name: string; slug: string; description: string;
  price: number; image: string; featured: boolean;
  category: { name: string; slug: string };
};
