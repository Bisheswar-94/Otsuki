export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  quantity: number;
};

const STORAGE_KEY = "otsuki-cart";
const CART_EVENT = "otsuki-cart-change";

export function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is CartItem =>
      item && typeof item.productId === "string" && typeof item.slug === "string" &&
      typeof item.name === "string" && typeof item.image === "string" &&
      Number.isFinite(item.price) && typeof item.size === "string" &&
      Number.isInteger(item.quantity) && item.quantity > 0
    );
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CART_EVENT));
}

export function addToCart(item: Omit<CartItem, "quantity">) {
  const items = readCart();
  const existing = items.find((row) => row.productId === item.productId && row.size === item.size);
  if (existing) existing.quantity += 1;
  else items.push({ ...item, quantity: 1 });
  saveCart(items);
}

export function updateCartQuantity(productId: string, size: string, quantity: number) {
  const items = readCart().map((item) =>
    item.productId === productId && item.size === size ? { ...item, quantity } : item
  ).filter((item) => item.quantity > 0);
  saveCart(items);
}

export function removeFromCart(productId: string, size: string) {
  saveCart(readCart().filter((item) => item.productId !== productId || item.size !== size));
}

export function cartCount(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function subscribeCart(onChange: () => void) {
  window.addEventListener(CART_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CART_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
