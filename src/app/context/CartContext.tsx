import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Product } from '../../lib/types/product';

// Product snapshots saved before USD pricing contain amounts in another currency.
const CART_STORAGE_KEY = 'fitzone-cart-usd-v2';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  addItem: (product: Product, quantity?: number) => boolean;
  setItemQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function readSavedCart(): CartItem[] {
  if (typeof window === 'undefined') return [];

  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored) as unknown;
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((item): item is CartItem => {
      if (!item || typeof item !== 'object') return false;
      const cartItem = item as CartItem;
      return (
        Boolean(cartItem.product?._id) &&
        Number.isInteger(cartItem.quantity) &&
        cartItem.quantity > 0
      );
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readSavedCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Keep cart interactions available when browser storage is unavailable.
    }
  }, [items]);

  const addItem = useCallback(
    (product: Product, quantity = 1) => {
      const amount = Math.max(1, Math.floor(quantity));
      if (product.productLeftCount < amount) return false;

      const existing = items.find((item) => item.product._id === product._id);
      const nextQuantity = (existing?.quantity ?? 0) + amount;
      if (nextQuantity > product.productLeftCount) return false;

      setItems((current) => {
        const currentItem = current.find(
          (item) => item.product._id === product._id
        );
        return currentItem
          ? current.map((item) =>
              item.product._id === product._id
                ? { product, quantity: item.quantity + amount }
                : item
            )
          : [...current, { product, quantity: amount }];
      });

      return true;
    },
    [items]
  );

  const setItemQuantity = useCallback(
    (productId: string, quantity: number) => {
      const amount = Math.floor(quantity);
      if (amount <= 0) {
        setItems((current) =>
          current.filter((item) => item.product._id !== productId)
        );
        return;
      }

      setItems((current) =>
        current.map((item) =>
          item.product._id === productId
            ? {
                ...item,
                quantity: Math.min(amount, item.product.productLeftCount),
              }
            : item
        )
      );
    },
    []
  );

  const removeItem = useCallback((productId: string) => {
    setItems((current) =>
      current.filter((item) => item.product._id !== productId)
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce(
        (total, item) => total + item.product.productPrice * item.quantity,
        0
      ),
      addItem,
      setItemQuantity,
      removeItem,
      clearCart,
    }),
    [items, addItem, setItemQuantity, removeItem, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
