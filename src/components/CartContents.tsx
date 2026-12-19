"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CartItem, readCart, removeFromCart, subscribeCart, updateCartQuantity } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export function CartContents() {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    const update = () => setItems(readCart());
    update();
    return subscribeCart(update);
  }, []);

  if (items.length === 0) return <div className="empty-products cart-empty">
    <span>NOTHING IN HERE. YET.</span><p>Your next move is waiting.</p>
    <Link href="/shop" className="button button-lime">CONTINUE SHOPPING ↗</Link>
  </div>;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return <div className="cart-layout">
    <section className="cart-items" aria-label="Items in your bag">
      {items.map((item) => <article className="cart-item" key={`${item.productId}-${item.size}`}>
        <Link className="cart-item-image" href={`/product/${item.slug}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}<img src={item.image} alt={item.name}/>
        </Link>
        <div className="cart-item-info">
          <Link href={`/product/${item.slug}`}><h2>{item.name}</h2></Link>
          <p>SIZE (UK) {item.size}</p><strong>{formatPrice(item.price)}</strong>
          <div className="cart-item-controls">
            <label htmlFor={`quantity-${item.productId}-${item.size}`}>QTY</label>
            <select id={`quantity-${item.productId}-${item.size}`} value={item.quantity}
              onChange={(event) => updateCartQuantity(item.productId, item.size, Number(event.target.value))}>
              {[1, 2, 3, 4, 5].map((quantity) => <option key={quantity} value={quantity}>{quantity}</option>)}
            </select>
            <button className="remove-item" onClick={() => removeFromCart(item.productId, item.size)}>REMOVE</button>
          </div>
        </div>
        <strong className="cart-line-total">{formatPrice(item.price * item.quantity)}</strong>
      </article>)}
    </section>
    <aside className="cart-summary">
      <p className="eyebrow">ORDER SUMMARY</p>
      <div><span>SUBTOTAL</span><strong>{formatPrice(subtotal)}</strong></div>
      <p>Shipping and payment are calculated at checkout.</p>
      <button className="button button-lime" disabled>CHECKOUT COMING SOON</button>
      <small>Your bag is saved on this device. Online checkout will be available once payments are configured.</small>
      <Link className="text-link" href="/shop">CONTINUE SHOPPING ↗</Link>
    </aside>
  </div>;
}
