import { createContext, useContext, useEffect, useMemo, useState } from "react";
const CartContext = createContext(null);
const KEY = "forma_cart";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
  });
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(cartItems)); }, [cartItems]);

  function addToCart(product) {
    setCartItems(items => {
      const found = items.find(item => item.id === product.id);
      return found
        ? items.map(item => item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, 99) } : item)
        : [...items, { id: product.id, title: product.title, price: product.price, image: product.image, category: product.category, quantity: 1 }];
    });
  }
  function updateQuantity(id, quantity) {
    if (quantity < 1) return removeFromCart(id);
    setCartItems(items => items.map(item => item.id === id ? { ...item, quantity: Math.min(quantity, 99) } : item));
  }
  function removeFromCart(id) { setCartItems(items => items.filter(item => item.id !== id)); }
  function clearCart() { setCartItems([]); }
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({ cartItems, addToCart, updateQuantity, removeFromCart, clearCart, itemCount, subtotal }), [cartItems, itemCount, subtotal]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() { const value = useContext(CartContext); if (!value) throw new Error("useCart must be used inside CartProvider"); return value; }
