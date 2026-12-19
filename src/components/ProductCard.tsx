import Link from "next/link";
import { StoreProduct } from "@/types";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product }: { product: StoreProduct }) {
  const isReferencePhoto = product.image.includes("/reference/");
  return <article className="product-card">
    <Link href={`/product/${product.slug}`} className="product-image">
      <span className="product-tag">{isReferencePhoto ? "PHOTO REFERENCE / CONCEPT ONLY" : "OTSUKI / DESIGN STUDY"}</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.image} alt={isReferencePhoto ? `Licensed layout reference photo for the ${product.name} concept` : product.name} />
      <span className="quick-view">VIEW PRODUCT ↗</span>
    </Link>
    <div className="product-meta"><div><h3>{product.name}</h3><p>{product.category.name}</p></div><strong>{formatPrice(product.price)}</strong></div>
  </article>;
}
