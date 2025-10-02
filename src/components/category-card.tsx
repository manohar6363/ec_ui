import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

type CategoryCardProps = {
  name: string;
  imageUrl: string;
  imageHint: string;
};

export function CategoryCard({ name, imageUrl, imageHint }: CategoryCardProps) {
  return (
    <Link href="#">
      <Card className="overflow-hidden group">
        <div className="aspect-[4/3] relative">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            data-ai-hint={imageHint}
          />
        </div>
        <CardContent className="p-4">
          <h3 className="text-lg font-semibold text-center">{name}</h3>
        </CardContent>
      </Card>
    </Link>
  );
}
