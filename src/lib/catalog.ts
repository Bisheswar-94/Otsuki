import { StoreProduct } from "@/types";

export const demoCategories = [
  { id: "cat-sneakers", name: "Sneakers", slug: "sneakers" },
  { id: "cat-running", name: "Running", slug: "running" },
  { id: "cat-formal", name: "Formal", slug: "formal" },
  { id: "cat-boots", name: "Boots", slug: "boots" },
  { id: "cat-sandals", name: "Sandals", slug: "sandals" },
  { id: "cat-heels-flats", name: "Heels & Flats", slug: "heels-flats" },
  { id: "cat-kids", name: "Kids", slug: "kids" },
];

type DemoProduct = StoreProduct & { id: string; active: boolean; variants: { id: string; size: string; color: string; stock: number }[] };

const catalog: Omit<DemoProduct, "id" | "active" | "variants">[] = [
  { name: "Aero Pulse 01", slug: "aero-pulse-01", description: "Lightweight everyday sneaker with a sculpted profile.", price: 749900, image: "/products/reference/studio-sneakers.jpg", featured: true, category: { name: "Sneakers", slug: "sneakers" } },
  { name: "Mono Court", slug: "mono-court", description: "A clean court-inspired leather sneaker with a cushioned sole.", price: 559900, image: "/products/reference/studio-sneakers.jpg", featured: true, category: { name: "Sneakers", slug: "sneakers" } },
  { name: "Heritage 88", slug: "heritage-88", description: "A retro court shape with layered panels and a soft padded collar.", price: 689900, image: "/products/reference/red-studio.jpg", featured: true, category: { name: "Sneakers", slug: "sneakers" } },
  { name: "Velocity Run", slug: "velocity-run", description: "Responsive running silhouette made for everyday miles.", price: 629900, image: "/products/reference/runner.jpg", featured: true, category: { name: "Running", slug: "running" } },
  { name: "Cloudstep 02", slug: "cloudstep-02", description: "A breathable knit runner with a springy, high-cushion midsole.", price: 799900, image: "/products/reference/runner.jpg", featured: true, category: { name: "Running", slug: "running" } },
  { name: "Trail Form XT", slug: "trail-form-xt", description: "A grippy all-terrain runner with reinforced panels and a stable base.", price: 849900, image: "/products/reference/runner.jpg", featured: false, category: { name: "Running", slug: "running" } },
  { name: "Axis Oxford", slug: "axis-oxford", description: "A refined lace-up with a modern shape and a flexible sole.", price: 699900, image: "/products/axis-oxford.svg", featured: false, category: { name: "Formal", slug: "formal" } },
  { name: "Metro Loafer", slug: "metro-loafer", description: "An easy slip-on loafer in smooth, understated black.", price: 649900, image: "/products/metro-loafer.svg", featured: false, category: { name: "Formal", slug: "formal" } },
  { name: "Night Shift Boot", slug: "night-shift-boot", description: "A confident lace-up boot with a durable everyday build.", price: 899900, image: "/products/reference/boots.jpg", featured: true, category: { name: "Boots", slug: "boots" } },
  { name: "Ridge High", slug: "ridge-high", description: "A padded high-top built for cool days and city streets.", price: 929900, image: "/products/reference/boots.jpg", featured: false, category: { name: "Boots", slug: "boots" } },
  { name: "Drift Slide", slug: "drift-slide", description: "A minimal cushioned slide for slow mornings and easy weekends.", price: 299900, image: "/products/reference/assorted-shoes.jpg", featured: false, category: { name: "Sandals", slug: "sandals" } },
  { name: "Form Strap Sandal", slug: "form-strap-sandal", description: "A secure two-strap sandal with a contoured footbed.", price: 379900, image: "/products/reference/assorted-shoes.jpg", featured: false, category: { name: "Sandals", slug: "sandals" } },
  { name: "Arc Heel", slug: "arc-heel", description: "A clean, sculptural heel made for long evenings out.", price: 599900, image: "/products/reference/assorted-shoes.jpg", featured: false, category: { name: "Heels & Flats", slug: "heels-flats" } },
  { name: "Studio Flat", slug: "studio-flat", description: "A softly structured flat for all-day wear.", price: 449900, image: "/products/reference/assorted-shoes.jpg", featured: false, category: { name: "Heels & Flats", slug: "heels-flats" } },
  { name: "Playday Mini", slug: "playday-mini", description: "A lightweight easy-on sneaker for little everyday explorers.", price: 329900, image: "/products/heritage-88.svg", featured: false, category: { name: "Kids", slug: "kids" } },
];

export const demoProducts: DemoProduct[] = catalog.map((product) => ({
  ...product,
  id: `demo-${product.slug}`,
  active: true,
  variants: (product.category.slug === "kids" ? ["1", "2", "3", "4", "5"] : ["6", "7", "8", "9", "10"]).map((size, index) => ({
    id: `${product.slug}-${size}`,
    size,
    color: "OTSUKI original",
    stock: 8 + index,
  })),
}));

export function findDemoProduct(slug: string) {
  return demoProducts.find((product) => product.slug === slug);
}
