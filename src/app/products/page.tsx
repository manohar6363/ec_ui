import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { PackageOpen } from "lucide-react";

export default function ProductsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-8 font-headline">All Products</h1>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              productId={product.id}
              name={product.name}
              category={product.category}
              price={product.price}
              imageUrl={product.imageUrl}
              imageHint={product.imageHint}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[400px] items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <PackageOpen className="h-12 w-12 text-muted-foreground" />
            <h2 className="text-xl font-semibold">No Products Found</h2>
            <p className="text-muted-foreground max-w-sm">
              It looks like we haven't added any products yet. Please check back later.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
