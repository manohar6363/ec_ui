import { PackageOpen } from "lucide-react";

export default function ProductsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-8 font-headline">All Products</h1>
      <div className="flex min-h-[400px] items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
        <div className="flex flex-col items-center gap-4">
          <PackageOpen className="h-12 w-12 text-muted-foreground" />
          <h2 className="text-xl font-semibold">No Products Found</h2>
          <p className="text-muted-foreground max-w-sm">
            It looks like we haven't added any products yet. Please check back later.
          </p>
        </div>
      </div>
    </div>
  );
}
