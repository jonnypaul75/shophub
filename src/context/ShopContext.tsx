import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { CartItem, Product, Order } from "../types";
import { products } from "../data/sampleData";

interface ShopContextType {
  cart: CartItem[];
  wishlist: number[];
  orders: Order[];
  addToCart: (product: Product) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  placeOrder: (address: Order["address"]) => Order;
  cartTotal: number;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

function loadState<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => loadState("shophub-cart", []));
  const [wishlist, setWishlist] = useState<number[]>(() => loadState("shophub-wishlist", []));
  const [orders, setOrders] = useState<Order[]>(() => loadState("shophub-orders", []));

  useEffect(() => {
    localStorage.setItem("shophub-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("shophub-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("shophub-orders", JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart((current) => current.filter((item) => item.product.id !== productId));
      return;
    }

    setCart((current) =>
      current.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: number) => {
    setCart((current) => current.filter((item) => item.product.id !== productId));
  };

  const toggleWishlist = (productId: number) => {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  };

  const isWishlisted = (productId: number) => wishlist.includes(productId);

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const placeOrder = (address: Order["address"]) => {
    if (cart.length === 0) {
      throw new Error("Your cart is empty.");
    }

    const order: Order = {
      id: `SH${Date.now()}`,
      items: cart,
      total: cartTotal,
      status: "Placed",
      date: new Date().toISOString(),
      sellerIds: [...new Set(cart.map((item) => item.product.shopId))],
      address,
    };

    setOrders((current) => [order, ...current]);
    setCart([]);
    return order;
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        addToCart,
        updateQuantity,
        removeFromCart,
        toggleWishlist,
        isWishlisted,
        placeOrder,
        cartTotal,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used inside ShopProvider");
  return context;
}

export { products };