"use client";
import { useState } from "react";
import { addToCart } from "@/lib/cart";

type Product = { id: string; slug: string; name: string; image: string; price: number };
type Variant = { id: string; size: string; stock: number };

export function AddToCart({ product, variants }: { product: Product; variants: Variant[] }) {
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);
  const inStock = variants.some((variant) => variant.stock > 0);

  function handleAdd() {
    if (!size) return;
    addToCart({ productId: product.id, slug: product.slug, name: product.name, image: product.image, price: product.price, size });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  return <>
    <label htmlFor="size">SELECT SIZE (UK)</label>
    <select id="size" value={size} onChange={(event) => setSize(event.target.value)}>
      <option value="" disabled>Choose your size</option>
      {variants.map((variant) => <option key={variant.id} value={variant.size} disabled={variant.stock < 1}>
        {variant.size}{variant.stock < 1 ? " (Sold out)" : ""}
      </option>)}
    </select>
    <button className="button button-lime" onClick={handleAdd} disabled={!size || !inStock}>
      {added ? "ADDED TO BAG ✓" : inStock ? "ADD TO BAG ↗" : "SOLD OUT"}
    </button>
    <small>Complimentary shipping on prepaid orders over ₹2,999. Select a size to see availability.</small>
  </>;
}
