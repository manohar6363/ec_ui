'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useSessionTracking } from "@/contexts/SessionTrackingContext";
import { useToast } from "@/hooks/use-toast";

type CartItemProps = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
};

export function CartItem({ id, name, price, quantity, imageUrl }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const { trackCartEvent } = useSessionTracking();
  const { toast } = useToast();

  const handleQuantityChange = (newQuantity: number) => {
    updateQuantity(id, newQuantity);
    trackCartEvent({ type: 'update_quantity', productId: id, quantity: newQuantity });
  };

  const handleRemove = () => {
    removeFromCart(id);
    trackCartEvent({ type: 'remove', productId: id });
    toast({
        variant: "destructive",
        title: "Removed from cart",
        description: `${name} has been removed from your cart.`,
    })
  };


  return (
    <div className="flex items-center gap-4 py-4 px-6">
      <div className="relative h-24 w-24 rounded-lg overflow-hidden bg-muted">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold">{name}</h3>
        <p className="text-muted-foreground">${price.toFixed(2)}</p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(quantity - 1)} disabled={quantity <= 1}>
          <Minus className="h-4 w-4" />
        </Button>
        <Input type="number" value={quantity} className="w-16 text-center" readOnly />
        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(quantity + 1)}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <p className="font-semibold w-20 text-right">
        ${(price * quantity).toFixed(2)}
      </p>
      <Button variant="ghost" size="icon" onClick={handleRemove}>
        <X className="h-5 w-5" />
      </Button>
    </div>
  );
}
