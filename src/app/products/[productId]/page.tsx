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

const product = {
  id: '1',
  name: 'Product Name',
  subtitle: 'Product Subtitle',
  category: 'Category',
  price: 99.99,
  originalPrice: 129.99,
  description: 'This is a placeholder description for the product. More details about the product\'s features, benefits, and specifications will be displayed here.',
  imageUrl: 'https://picsum.photos/seed/1/600/600',
  imageHint: 'product image'
}

export default function ProductPage({ params }: { params: { productId: string } }) {
  const { trackProductViewStart, trackProductViewEnd } = useSessionTracking();
  const { addToCart } = useCart();
  const { trackCartEvent } = useSessionTracking();
  const { isLoggedIn, login } = useUser();
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);


  useEffect(() => {
    trackProductViewStart(params.productId);
    return () => {
      trackProductViewEnd(params.productId);
    };
  }, [params.productId, trackProductViewStart, trackProductViewEnd]);
  
  const handleAddToCart = () => {
    if (!isLoggedIn) {
      setLoginModalOpen(true);
      return;
    }
    addToCart({
        id: params.productId,
        name: product.name,
        price: product.price,
        imageUrl: `https://picsum.photos/seed/${params.productId}/600/600`,
        imageHint: 'product image'
    });
    trackCartEvent({ type: 'add', productId: params.productId, quantity: 1 });
  }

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
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <div className="aspect-square relative bg-muted rounded-lg">
            <Image
              src={`https://picsum.photos/seed/${params.productId}/600/600`}
              alt="Product image"
              fill
              className="object-cover rounded-lg"
              data-ai-hint="product image"
            />
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <Badge>{product.category}</Badge>
            <h1 className="text-4xl font-bold tracking-tight mt-2 font-headline">{product.name}</h1>
            <h2 className="text-2xl text-muted-foreground mt-1">{product.subtitle}</h2>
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
              <span className="text-xl text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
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
