import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]); 
  const [buyer, setBuyer] = useState({ name: "", email: "", phone: "" });

  const addToCart = (p, qty = 1) => {
    setCart(prev => {
      const found = prev.find(it => it.id === p.id);
      if (found) {
        return prev.map(it =>
          it.id === p.id
            ? { ...it, qty: Math.min(it.qty + qty, p.stock ?? 999) }
            : it
        );
      }
      return [...prev, { id: p.id, title: p.title, price: p.price, image: p.image, stock: p.stock, qty }];
    });
  };

  const removeItem = (id) => setCart(prev => prev.filter(it => it.id !== id));
  const inc = (id) => setCart(prev => prev.map(it => it.id === id ? { ...it, qty: Math.min(it.qty+1, it.stock ?? 999) } : it));
  const dec = (id) => setCart(prev => prev.map(it => it.id === id ? { ...it, qty: Math.max(1, it.qty-1) } : it));
  const clear = () => setCart([]);

  const count = useMemo(() => cart.reduce((n, it) => n + it.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((s, it) => s + it.price * it.qty, 0), [cart]);

  const canBuy =
    cart.length > 0 &&
    buyer.name.trim().length >= 2 &&
    /\S+@\S+\.\S+/.test(buyer.email) &&
    /^\+?\d[\d\s-]{5,}$/.test(buyer.phone);

  const value = useMemo(() => ({
    cartOpen, setCartOpen,
    cart, addToCart, removeItem, inc, dec, clear,
    buyer, setBuyer,
    count, subtotal, canBuy,
  }), [cartOpen, cart, buyer, count, subtotal, canBuy]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
