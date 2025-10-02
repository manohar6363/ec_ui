import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PackageOpen } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl font-headline">
        Welcome to Fresh Basket
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        Your one-stop shop for the freshest groceries, delivered right to your door. Our digital shelves are currently being stocked with the best produce.
      </p>
      <div className="mt-12">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-2">
              <PackageOpen className="h-6 w-6" />
              <span>Store Status</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Our store is currently empty. Please check back soon for a wide selection of fresh products and categories!</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
