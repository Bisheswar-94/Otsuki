import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { AddToCart } from "@/components/AddToCart";
import { findDemoProduct } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let product: any = null;
  try {
    product = await prisma.product.findUnique({ where: { slug }, include: { category: true, variants: true } });
  } catch {}
  if (!product) product = findDemoProduct(slug) ?? null;
  if (!product || !product.active) notFound();

  return <main className="page-shell product-page">
    <div className="product-detail-image">
      {/* eslint-disable-next-line @next/next/no-img-element */}<img src={product.image} alt={product.name}/>
      <span>{product.image.includes("/reference/") ? "PHOTO REFERENCE / NOT A PRODUCT IMAGE" : "OTSUKI / DESIGN STUDY"}</span>
    </div>
    <div className="product-detail-copy">
      <p className="eyebrow">{product.category.name.toUpperCase()} / OTSUKI ORIGINAL</p>
      <h1>{product.name.toUpperCase()}</h1>
      <strong className="detail-price">{formatPrice(product.price)}</strong>
      <p>{product.description}</p>
      <AddToCart product={{ id: product.id, slug: product.slug, name: product.name, image: product.image, price: product.price }} variants={product.variants} />
    </div>
  </main>;
}
