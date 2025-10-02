'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { CartItem } from "@/components/cart-item";
import { useCart } from "@/contexts/CartContext";
import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LoginModal } from "@/components/login-modal";

export default function CartPage() {
  const { cartItems, subtotal, taxes, total } = useCart();
  const { isLoggedIn, login } = useUser();
  const router = useRouter();
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);

  const handleCheckout = () => {
    if (!isLoggedIn) {
      setLoginModalOpen(true);
    } else {
      router.push('/checkout');
    }
  };
  
  const handleLoginSuccess = () => {
    login({ id: '1', email: 'test@example.com' });
    setLoginModalOpen(false);
    router.push('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-8 font-headline">Your Cart</h1>
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <ShoppingCart className="h-12 w-12 text-muted-foreground" />
            <h2 className="text-xl font-semibold">Your cart is empty</h2>
            <p className="text-muted-foreground max-w-sm">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Button asChild className="mt-4">
              <Link href="/categories">Browse Categories</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold tracking-tight mb-8 font-headline">Your Cart</h1>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                  {cartItems.map(item => (
                    <CartItem key={item.id} {...item} />
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-8 font-headline">Order Summary</h2>
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>${taxes.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleCheckout} className="w-full" size="lg">
                Proceed to Checkout
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </>
  );
}
