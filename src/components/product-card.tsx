'use client';

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCart } from "@/contexts/CartContext";
import { useSessionTracking } from "@/contexts/SessionTrackingContext";
import { Product, getProductById } from "@/lib/products";
import { useUser } from "@/contexts/UserContext";
import { useState } from "react";
import { LoginModal } from "./login-modal";
import { useToast } from "@/hooks/use-toast";


type ProductCardProps = {
  productId: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
  imageHint: string;
};

export function ProductCard({
  productId,
  name,
  category,
  price,
  imageUrl,
  imageHint,
}: ProductCardProps) {
  const { addToCart } = useCart();
  const { trackCartEvent } = useSessionTracking();
  const { isLoggedIn, login } = useUser();
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const { toast } = useToast();

  const handleAddToCart = () => {
    const product = getProductById(productId);
    if (!product) return;

    if (!isLoggedIn) {
      setLoginModalOpen(true);
      return;
    }
    
    addToCart(product);
    trackCartEvent({ type: 'add', productId, quantity: 1 });
    toast({
        title: "Added to cart",
        description: `${name} has been added to your cart.`,
    })
  };

  const handleLoginSuccess = () => {
    login({ id: '1', email: 'test@example.com' });
    setLoginModalOpen(false);
    handleAddToCart();
  };

  return (
    <>
    <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
    />
    <Card className="overflow-hidden flex flex-col">
      <Link href={`/products/${productId}`}>
        <div className="aspect-[4/3] relative">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover"
            data-ai-hint={imageHint}
          />
        </div>
      </Link>
      <CardHeader>
        <CardTitle className="truncate">{name}</CardTitle>
        <CardDescription>{category}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex justify-between items-center">
          <p className="text-xl font-semibold">${price.toFixed(2)}</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={handleAddToCart}>
          <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
        </Button>
      </CardFooter>
    </Card>
    </>
  );
}
