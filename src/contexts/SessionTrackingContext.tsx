'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';

type ProductView = {
  productId: string;
  startTime: number;
  endTime?: number;
  duration?: number;
};

type CartEvent = {
  type: 'add' | 'remove' | 'update_quantity' | 'clear';
  productId?: string;
  quantity?: number;
  timestamp: number;
};

type Session = {
  productViews: ProductView[];
  cartEvents: CartEvent[];
};

type SessionTrackingContextType = {
  session: Session;
  trackProductViewStart: (productId: string) => void;
  trackProductViewEnd: (productId: string) => void;
  trackCartEvent: (event: Omit<CartEvent, 'timestamp'>) => void;
};

const SessionTrackingContext = createContext<SessionTrackingContextType | undefined>(undefined);

export const useSessionTracking = () => {
  const context = useContext(SessionTrackingContext);
  if (!context) {
    throw new Error('useSessionTracking must be used within a SessionTrackingProvider');
  }
  return context;
};

export const SessionTrackingProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session>({ productViews: [], cartEvents: [] });

  const trackProductViewStart = useCallback((productId: string) => {
    setSession(prev => ({
      ...prev,
      productViews: [...prev.productViews, { productId, startTime: Date.now() }],
    }));
  }, []);

  const trackProductViewEnd = useCallback((productId: string) => {
    setSession(prev => {
      const now = Date.now();
      return {
        ...prev,
        productViews: prev.productViews.map(view => {
          if (view.productId === productId && !view.endTime) {
            return {
              ...view,
              endTime: now,
              duration: now - view.startTime,
            };
          }
          return view;
        }),
      };
    });
  }, []);

  const trackCartEvent = useCallback((event: Omit<CartEvent, 'timestamp'>) => {
    setSession(prev => ({
      ...prev,
      cartEvents: [...prev.cartEvents, { ...event, timestamp: Date.now() }],
    }));
  }, []);

  const value = {
    session,
    trackProductViewStart,
    trackProductViewEnd,
    trackCartEvent,
  };

  return <SessionTrackingContext.Provider value={value}>{children}</SessionTrackingContext.Provider>;
};
