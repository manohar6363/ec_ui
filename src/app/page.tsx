import { Button } from "@/components/ui/button";
import { PackageOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="relative h-[560px] bg-primary/10 flex items-center justify-center rounded-xl overflow-hidden">
        <div className="text-center z-10 p-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-primary-foreground font-headline">
            Welcome to Fresh Basket
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-primary-foreground/80">
            Your one-stop shop for the freshest groceries, delivered right to your door.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/categories">Shop Now</Link>
          </Button>
        </div>
        <Image
            src="https://picsum.photos/seed/1/1800/600"
            alt="Hero background"
            fill
            className="object-cover"
            data-ai-hint="grocery store background"
          />
      </section>

      <section className="py-16 sm:py-24">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight font-headline">Featured Products</h2>
          <Link href="/products" className="text-sm font-medium text-primary hover:text-primary/80">
            View all
            <span aria-hidden="true"> &rarr;</span>
          </Link>
        </div>
        
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <PackageOpen className="h-12 w-12 text-muted-foreground" />
            <h2 className="text-xl font-semibold">No Products Yet</h2>
            <p className="text-muted-foreground max-w-sm">
              Our digital shelves are currently being stocked. Check back soon for the freshest produce!
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
