import { CartContents } from "@/components/CartContents";

export default function CartPage() {
  return <main className="page-shell cart-page">
    <p className="eyebrow">OTSUKI / YOUR SELECTION</p>
    <h1>YOUR BAG.</h1>
    <CartContents />
  </main>;
}
