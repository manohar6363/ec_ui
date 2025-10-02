'use client';

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useSessionTracking } from "@/contexts/SessionTrackingContext";
import { useEffect, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useUser } from "@/contexts/UserContext";
import { LoginModal } from "@/components/login-modal";
import { getProductById, Product } from "@/lib/products";
import { notFound } from 'next/navigation';


export default function ProductPage({ params }: { params: { productId: string } }) {
  const { trackProductViewStart, trackProductViewEnd } = useSessionTracking();
  const { addToCart } = useCart();
  const { trackCartEvent } = useSessionTracking();
  const { isLoggedIn, login } = useUser();
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const fetchedProduct = getProductById(params.productId);
    if (fetchedProduct) {
      setProduct(fetchedProduct);
      trackProductViewStart(params.productId);
    } else {
        // In a real app, you might want to navigate to a 404 page
        // For now, we'll just log an error.
        console.error("Product not found");
        return notFound();
    }
    return () => {
      trackProductViewEnd(params.productId);
    };
  }, [params.productId, trackProductViewStart, trackProductViewEnd]);
  
  const handleAddToCart = () => {
    if (!product) return;
    if (!isLoggedIn) {
      setLoginModalOpen(true);
      return;
    }
    addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        imageHint: product.imageHint
    });
    trackCartEvent({ type: 'add', productId: product.id, quantity: 1 });
  }

  const handleLoginSuccess = () => {
    login({ id: '1', email: 'test@example.com' });
    setLoginModalOpen(false);
    handleAddToCart();
  };

  if (!product) {
      return <div>Loading...</div>; // Or a skeleton loader
  }

  return (
    <>
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <div className="aspect-square relative bg-muted rounded-lg">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover rounded-lg"
              data-ai-hint={product.imageHint}
            />
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <Badge>{product.category}</Badge>
            <h1 className="text-4xl font-bold tracking-tight mt-2 font-headline">{product.name}</h1>
          </div>
          
          <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-primary text-primary" />
                  <Star className="w-5 h-5 fill-primary text-primary" />
                  <Star className="w-5 h-5 fill-primary text-primary" />
                  <Star className="w-5 h-5 fill-primary text-primary" />
                  <Star className="w-5 h-5 text-muted-foreground" />
              </div>
              <span className="text-muted-foreground text-sm">(12 reviews)</span>
          </div>

          <p className="text-lg">
            {product.description}
          </p>

          <div className="flex items-baseline gap-4">
              <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
              )}
          </div>

          <div className="flex gap-4">
            <Button size="lg" className="flex-grow" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline">
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
