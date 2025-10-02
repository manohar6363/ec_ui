import { CategoryCard } from "@/components/category-card";
import { categories } from "@/lib/categories";
import { FolderSearch } from "lucide-react";

export default function CategoriesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-8 font-headline">Categories</h1>
      {categories.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              name={category.name}
              imageUrl={category.imageUrl}
              imageHint={category.imageHint}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[400px] items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <FolderSearch className="h-12 w-12 text-muted-foreground" />
            <h2 className="text-xl font-semibold">No Categories Found</h2>
            <p className="text-muted-foreground max-w-sm">
              It looks like we haven't added any categories yet. Please check back later.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
