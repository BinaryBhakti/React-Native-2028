import { createContext, useContext, useState, type ReactNode } from 'react';

import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

type Cart = {
  cartItems: CartItem[];
  totalItems: number;
  totalAmount: number;
  getProductCount: (productId: string) => number;
  addToCart: (product: Product) => void;
  decrementQuantity: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<Cart | null>(null);

// Returns a new list with one product's count changed. A count of zero drops the product.
function changeCount(items: CartItem[], productId: string, change: number) {
  return items
    .map((item) => (item.product.id === productId ? { ...item, count: item.count + change } : item))
    .filter((item) => item.count > 0);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const cart: Cart = {
    cartItems,
    // Totals are worked out from cartItems on every render, so they cannot go out of date.
    totalItems: cartItems.reduce((sum, item) => sum + item.count, 0),
    totalAmount: cartItems.reduce((sum, item) => sum + item.product.price * item.count, 0),
    getProductCount: (productId) =>
      cartItems.find((item) => item.product.id === productId)?.count ?? 0,
    addToCart: (product) =>
      setCartItems((items) =>
        items.some((item) => item.product.id === product.id)
          ? changeCount(items, product.id, 1)
          : [...items, { product, count: 1 }],
      ),
    decrementQuantity: (productId) => setCartItems((items) => changeCount(items, productId, -1)),
    removeFromCart: (productId) =>
      setCartItems((items) => items.filter((item) => item.product.id !== productId)),
    clearCart: () => setCartItems([]),
  };

  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart must be used inside CartProvider');
  return cart;
}
