import { createContext, useMemo, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import type { CartItem, Perfume } from '@/types';

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  subtotal: number;
  totalCount: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (
    perfume: Perfume,
    sizeMl: number,
    unitPrice: number,
    openBag?: boolean
  ) => void;
  updateQuantity: (perfumeId: string, sizeMl: number, delta: number) => void;
  removeItem: (perfumeId: string, sizeMl: number) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const addItem = (
    perfume: Perfume,
    sizeMl: number,
    unitPrice: number,
    openBag = false
  ) => {
    if (!user) {
      setIsDrawerOpen(false);
      navigate('/login', {
        state: {
          from: `${location.pathname}${location.search}`,
          message:
            'Please sign in or create an account to add perfumes to your bag.',
        },
      });
      return;
    }

    setItems((prev) => {
      const existing = prev.find(
        (item) => item.perfume.id === perfume.id && item.sizeMl === sizeMl
      );
      if (existing) {
        return prev.map((item) =>
          item.perfume.id === perfume.id && item.sizeMl === sizeMl
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { perfume, sizeMl, unitPrice, quantity: 1 }];
    });

    if (openBag) {
      setIsDrawerOpen(true);
    }
  };

  const updateQuantity = (perfumeId: string, sizeMl: number, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.perfume.id === perfumeId && item.sizeMl === sizeMl
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (perfumeId: string, sizeMl: number) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.perfume.id === perfumeId && item.sizeMl === sizeMl)
      )
    );
  };

  const clearCart = () => setItems([]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        subtotal,
        totalCount,
        openDrawer,
        closeDrawer,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
