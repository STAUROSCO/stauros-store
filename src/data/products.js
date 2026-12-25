import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { findProduct } from "@/data/products";

const CartContext = createContext(null);
const KEY = "stauros-cart-v1";

const load = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter((i) => findProduct(i.id)) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(load);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add = (id, size, qty = 1) =>
    setItems((prev) => {
      const hit = prev.find((i) => i.id === id && i.size === size);
      if (hit) return prev.map((i) => (i === hit ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { id, size, qty }];
    });

  const setQty = (id, size, qty) =>
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => !(i.id === id && i.size === size))
        : prev.map((i) => (i.id === id && i.size === size ? { ...i, qty } : i))
    );

  const value = useMemo(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + i.qty * findProduct(i.id).price, 0);
    return { items, count, subtotal, add, setQty, open, setOpen };
  }, [items, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
