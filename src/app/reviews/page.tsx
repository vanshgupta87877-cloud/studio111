'use client';

import { products } from '@/lib/products';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Star } from 'lucide-react';
import Link from 'next/link';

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
    </div>
  );
};

export default function ReviewsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-center">Customer Reviews</h1>
      <div className="grid gap-8 md:grid-cols-1">
        {products.map((product) => (
          <Card key={product.id}>
            <CardHeader>
              <CardTitle className="hover:underline">
                  <Link href={`/product/${product.id}`}>
                    {product.name}
                  </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {product.reviews.length > 0 ? (
                <div className="space-y-6">
                  {product.reviews.map((review, index) => (
                    <div key={review.id}>
                      <div className="flex items-start gap-4">
                        <Avatar>
                          <AvatarImage src={review.avatarUrl} alt={review.username} />
                          <AvatarFallback>{review.username.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="w-full">
                          <div className="flex items-center justify-between">
                            <p className="font-semibold">{review.username}</p>
                            <StarRating rating={review.rating} />
                          </div>
                          <p className="mt-2 text-muted-foreground">{review.comment}</p>
                        </div>
                      </div>
                      {index < product.reviews.length - 1 && <Separator className="mt-4"/>}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No reviews for this product yet.</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
