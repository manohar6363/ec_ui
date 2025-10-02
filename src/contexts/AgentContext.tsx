'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';

type AgentContextType = {
  isAgentEnabled: boolean;
  toggleAgent: () => void;
  agentNavigate: (page: string) => void;
  agentAddToCart: (productId: string, quantity: number) => void;
  agentCheckout: () => void;
};

const AgentContext = createContext<AgentContextType | undefined>(undefined);

export const useAgent = () => {
  const context = useContext(AgentContext);
  if (!context) {
    throw new Error('useAgent must be used within an AgentProvider');
  }
  return context;
};

export const AgentProvider = ({ children }: { children: ReactNode }) => {
  const [isAgentEnabled, setIsAgentEnabled] = useState(false);
  const { toast } = useToast();

  const toggleAgent = () => {
    const newAgentState = !isAgentEnabled;
    setIsAgentEnabled(newAgentState);
    toast({
      title: `AI Agent ${newAgentState ? 'Enabled' : 'Disabled'}`,
      description: `The AI agent is now ${newAgentState ? 'active' : 'inactive'}.`,
    });
  };

  const agentNavigate = useCallback((page: string) => {
    if (isAgentEnabled) {
      console.log(`AI Agent: Navigating to ${page}...`);
      // In a real implementation, this would use the Next.js router.
      // e.g., router.push(page);
      toast({
        title: 'AI Agent Action',
        description: `Navigating to ${page}.`,
      });
    }
  }, [isAgentEnabled, toast]);

  const agentAddToCart = useCallback((productId: string, quantity: number) => {
    if (isAgentEnabled) {
      console.log(`AI Agent: Adding ${quantity} of product ${productId} to cart...`);
      // In a real implementation, this would call the cart context.
      // e.g., addToCart(product, quantity);
       toast({
        title: 'AI Agent Action',
        description: `Added product ${productId} to cart.`,
      });
    }
  }, [isAgentEnabled, toast]);

  const agentCheckout = useCallback(() => {
    if (isAgentEnabled) {
      console.log('AI Agent: Proceeding to checkout...');
      // In a real implementation, this would navigate to the checkout page.
      // e.g., router.push('/checkout');
      toast({
        title: 'AI Agent Action',
        description: 'Proceeding to checkout.',
      });
    }
  }, [isAgentEnabled, toast]);


  const value = {
    isAgentEnabled,
    toggleAgent,
    agentNavigate,
    agentAddToCart,
    agentCheckout,
  };

  return <AgentContext.Provider value={value}>{children}</AgentContext.Provider>;
};
