"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { cartCount, readCart, subscribeCart } from "@/lib/cart";

export function Header() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const update = () => setCount(cartCount(readCart()));
    update();
    return subscribeCart(update);
  }, []);
  return <header className="site-header">
    <BrandMark />
    <nav aria-label="Main navigation">
      <Link href="/shop">SHOP</Link><a href="/#collections">COLLECTIONS</a><a href="/#story">OUR STORY</a>
    </nav>
    <div className="header-actions"><Link href="/shop">FIND YOUR PAIR <span>↗</span></Link><Link href="/cart" aria-label={`Shopping bag, ${count} items`}>BAG ({count})</Link></div>
  </header>;
}
