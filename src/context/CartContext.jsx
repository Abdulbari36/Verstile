import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product, size = 'M', color = 'Black') => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.size === size && item.color === color);
      if (existing) {
        return prev.map((item) => item.id === product.id && item.size === size && item.color === color ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, size, color, quantity: 1 }];
    });
  };

  const updateQuantity = (id, size, color, delta) => {
    setCartItems((prev) => prev.flatMap((item) => {
      if (item.id === id && item.size === size && item.color === color) {
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? [{ ...item, quantity: nextQty }] : [];
      }
      return [item];
    }));
  };

  const removeFromCart = (id, size, color) => {
    setCartItems((prev) => prev.filter((item) => !(item.id === id && item.size === size && item.color === color)));
  };

  const cartCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.quantity, 0), [cartItems]);

  const subtotal = useMemo(() => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0), [cartItems]);

  const value = { cartItems, addToCart, updateQuantity, removeFromCart, cartCount, subtotal };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
