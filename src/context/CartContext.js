"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem("cart_items");
      const parsedCart = storedCart ? JSON.parse(storedCart) : [];
      if (Array.isArray(parsedCart)) {
        setCart(parsedCart.filter((item) =>
          item && typeof item.id === "string" && Number.isFinite(item.price) &&
          Number.isInteger(item.quantity) && item.quantity > 0
        ));
      }
    } catch {
      try {
        localStorage.removeItem("cart_items");
      } catch {
        // Storage can be disabled by the browser.
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem("cart_items", JSON.stringify(cart));
      } catch {
        // Keep the in-memory cart usable when storage is unavailable or full.
      }
    }
  }, [cart, hydrated]);

  const addToCart = (product, qty = 1) => {
    const quantity = Math.max(1, Math.floor(Number(qty) || 1));
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateQuantity = (id, change) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + change } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
