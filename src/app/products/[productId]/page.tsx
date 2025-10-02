import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart } from "lucide-react";
import Image from "next/image";

export default function ProductPage({ params }: { params: { productId: string } }) {
  return (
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
          <Badge>Category</Badge>
          <h1 className="text-4xl font-bold tracking-tight mt-2 font-headline">Product Name</h1>
          <h2 className="text-2xl text-muted-foreground mt-1">Product Subtitle</h2>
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
          This is a placeholder description for the product. More details about the product's features, benefits, and specifications will be displayed here.
        </p>

        <div className="flex items-baseline gap-4">
            <span className="text-3xl font-bold">$99.99</span>
            <span className="text-xl text-muted-foreground line-through">$129.99</span>
        </div>

        <div className="flex gap-4">
          <Button size="lg" className="flex-grow">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
          <Button size="lg" variant="outline">
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  );
}
