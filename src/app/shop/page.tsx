import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/ProductCard";
import { demoCategories, demoProducts } from "@/lib/catalog";
export const dynamic = "force-dynamic";

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const params = await searchParams;
  let products: any[] = [], categories: any[] = [];
  try {
    categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
    products = await prisma.product.findMany({ where: { active: true, ...(params.category ? { category: { slug: params.category } } : {}) }, include: { category: true }, orderBy: { createdAt: "desc" } });
  } catch {}
  if (categories.length === 0) categories = demoCategories;
  if (products.length === 0) products = demoProducts.filter((product) => !params.category || product.category.slug === params.category);
  return <main className="page-shell"><div className="page-title"><p className="eyebrow">OTSUKI / THE STORE</p><h1>FIND YOUR<br/><em>FOOTING.</em></h1><p>Everyday essentials. Statement pieces. Footwear for every move.</p><div className="preview-disclaimer">CONCEPT PREVIEW — LICENSED PHOTOS ARE FOR LAYOUT REFERENCE ONLY. SAMPLE CATALOG, NOT FOR SALE.</div></div>
    <div className="shop-layout"><aside className="filters"><span className="eyebrow">CATEGORIES</span><a href="/shop">ALL FOOTWEAR</a>{categories.map(c=><a key={c.id} href={`/shop?category=${c.slug}`}>{c.name.toUpperCase()}</a>)}</aside>
    <section className="shop-results"><div className="results-top"><span>{products.length} PRODUCTS</span><span>DESIGNED TO MOVE ↗</span></div>{products.length ? <div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-products"><p>No products found yet. Seed the database to add the launch collection.</p><code>npm run db:seed</code></div>}</section></div>
  </main>;
}
