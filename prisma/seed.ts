import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const data = [
    { name: "Sneakers", slug: "sneakers" },
    { name: "Running", slug: "running" },
    { name: "Formal", slug: "formal" },
    { name: "Boots", slug: "boots" },
    { name: "Sandals", slug: "sandals" },
    { name: "Heels & Flats", slug: "heels-flats" },
    { name: "Kids", slug: "kids" }
  ];
  for (const category of data) await prisma.category.upsert({
    where: { slug: category.slug }, update: {}, create: category
  });
  const products = [
    { name: "Aero Pulse 01", slug: "aero-pulse-01", description: "Lightweight everyday sneaker with a sculpted profile.", price: 749900, image: "/products/reference/studio-sneakers.jpg", featured: true, category: "sneakers" },
    { name: "Velocity Run", slug: "velocity-run", description: "Responsive running silhouette made for everyday miles.", price: 629900, image: "/products/reference/runner.jpg", featured: true, category: "running" },
    { name: "Mono Court", slug: "mono-court", description: "Clean court-inspired leather sneaker.", price: 559900, image: "/products/reference/studio-sneakers.jpg", featured: true, category: "sneakers" },
    { name: "Night Shift Boot", slug: "night-shift-boot", description: "A confident boot with a durable everyday build.", price: 899900, image: "/products/reference/boots.jpg", featured: true, category: "boots" },
    { name: "Heritage 88", slug: "heritage-88", description: "A retro court shape with layered panels and a soft padded collar.", price: 689900, image: "/products/reference/red-studio.jpg", featured: true, category: "sneakers" },
    { name: "Cloudstep 02", slug: "cloudstep-02", description: "A breathable knit runner with a springy, high-cushion midsole.", price: 799900, image: "/products/reference/runner.jpg", featured: true, category: "running" },
    { name: "Trail Form XT", slug: "trail-form-xt", description: "A grippy all-terrain runner with reinforced panels and a stable base.", price: 849900, image: "/products/reference/runner.jpg", featured: false, category: "running" },
    { name: "Axis Oxford", slug: "axis-oxford", description: "A refined lace-up with a modern shape and a flexible sole.", price: 699900, image: "/products/axis-oxford.svg", featured: false, category: "formal" },
    { name: "Metro Loafer", slug: "metro-loafer", description: "An easy slip-on loafer in smooth, understated black.", price: 649900, image: "/products/metro-loafer.svg", featured: false, category: "formal" },
    { name: "Ridge High", slug: "ridge-high", description: "A padded high-top built for cool days and city streets.", price: 929900, image: "/products/reference/boots.jpg", featured: false, category: "boots" },
    { name: "Drift Slide", slug: "drift-slide", description: "A minimal cushioned slide for slow mornings and easy weekends.", price: 299900, image: "/products/reference/assorted-shoes.jpg", featured: false, category: "sandals" },
    { name: "Form Strap Sandal", slug: "form-strap-sandal", description: "A secure two-strap sandal with a contoured footbed.", price: 379900, image: "/products/reference/assorted-shoes.jpg", featured: false, category: "sandals" },
    { name: "Arc Heel", slug: "arc-heel", description: "A clean, sculptural heel made for long evenings out.", price: 599900, image: "/products/reference/assorted-shoes.jpg", featured: false, category: "heels-flats" },
    { name: "Studio Flat", slug: "studio-flat", description: "A softly structured flat for all-day wear.", price: 449900, image: "/products/reference/assorted-shoes.jpg", featured: false, category: "heels-flats" },
    { name: "Playday Mini", slug: "playday-mini", description: "A lightweight easy-on sneaker for little everyday explorers.", price: 329900, image: "/products/heritage-88.svg", featured: false, category: "kids" }
  ];
  for (const p of products) {
    const category = await prisma.category.findUniqueOrThrow({ where: { slug: p.category } });
    const sizes = p.category === "kids" ? ["1", "2", "3", "4", "5"] : ["6", "7", "8", "9", "10"];
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: { categoryId: category.id, name: p.name, description: p.description, price: p.price, image: p.image, featured: p.featured, active: true },
      create: { name: p.name, slug: p.slug, description: p.description, price: p.price, image: p.image, featured: p.featured, categoryId: category.id, variants: { create: sizes.map((size, i) => ({ size, color: "OTSUKI original", stock: 8 + i, sku: `${p.slug.toUpperCase()}-${size}` })) } }
    });
  }
}
main().finally(() => prisma.$disconnect());
