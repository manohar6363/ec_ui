import { Button } from "@/components/ui/button";
import { CreditCard } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-8 font-headline">Checkout</h1>
      <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
        <div className="flex flex-col items-center gap-4">
          <CreditCard className="h-12 w-12 text-muted-foreground" />
          <h2 className="text-xl font-semibold">Checkout is not available</h2>
          <p className="text-muted-foreground max-w-sm">
            There are no items in your cart to check out.
          </p>
          <Button asChild className="mt-4">
            <Link href="/categories">Start Shopping</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
