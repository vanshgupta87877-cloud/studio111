import Link from 'next/link';
import type { Product } from '@/lib/products';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Send, Download } from 'lucide-react';
import Image from 'next/image';

type ProductCardProps = {
  product: Product;
};

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
          }`}
        />
      ))}
      <span className="ml-2 text-sm text-muted-foreground">
        {rating}/5
      </span>
    </div>
  );
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
      <div className="relative">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={600}
          height={300}
          className="w-full h-40 object-cover"
          data-ai-hint="gaming background"
        />
      </div>
      <CardContent className="p-4 flex-grow">
        <div className="flex gap-4">
          <Image
            src={product.iconUrl}
            alt={`${product.name} icon`}
            width={80}
            height={80}
            className="rounded-lg w-20 h-20 object-cover"
            data-ai-hint="gaming icon"
          />
          <div className="space-y-1">
            <h3 className="text-xl font-bold truncate">{product.name}</h3>
            <p className="text-sm text-muted-foreground">APK {product.version}</p>
            <p className="text-sm text-muted-foreground">Full Unlocked</p>
          </div>
        </div>
        <div className="mt-4 space-y-2">
            <p className="text-xs text-muted-foreground">{product.updatedAt}</p>
            <StarRating rating={product.rating} />
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex-col gap-2">
        <Button asChild className="w-full">
          <Link href={`/product/${product.id}`}>
             <Download className="mr-2 h-4 w-4" />
             Free Download
          </Link>
        </Button>
        <Button asChild className="w-full" variant="outline">
          <Link href={`/product/${product.id}`}>
             <Send className="mr-2 h-4 w-4" />
             Join Telegram Channel
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
