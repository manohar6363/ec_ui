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
import { Badge } from "@/components/ui/badge";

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
  return (
    <Card className="overflow-hidden">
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
      <CardContent>
        <div className="flex justify-between items-center">
          <p className="text-xl font-semibold">${price.toFixed(2)}</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
          <ShoppingCart className="mr-2" /> Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
