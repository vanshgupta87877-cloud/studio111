

'use client';

import { useState, useEffect } from 'react';
import { products, type Product } from '@/lib/products';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ShieldCheck, Zap, GaugeCircle, Download, Youtube, Star } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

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

export default function ProductPage({ params }: { params: { id: string } }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();
  const [product, setProduct] = useState<Product | null | undefined>(undefined);

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === params.id);
    setProduct(foundProduct);
  }, [params.id]);

  const handlePurchaseClick = () => {
    setIsDialogOpen(true);
  };

  const handleSubscribeClick = () => {
    // In a real scenario, you might want to verify the subscription.
    // For now, we'll just assume they subscribed.
    setIsSubscribed(true);
    // The link will open in a new tab, so we don't need to do anything else here.
  };

  const handleDownloadClick = () => {
    if (!isSubscribed) {
      toast({
        title: 'Subscription Required',
        description: 'Please subscribe to the channel to unlock the download.',
        variant: 'destructive',
      });
    }
  };
  
  if (product === undefined) {
    return (
        <div className="max-w-5xl mx-auto space-y-12">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                <div className="flex flex-col justify-center space-y-6">
                    <div>
                        <Skeleton className="h-10 w-3/4 mb-4" />
                        <Skeleton className="h-20 w-full" />
                    </div>
                    <Skeleton className="h-24 w-full" />
                    <div className="flex items-center justify-between">
                        <Skeleton className="h-10 w-24" />
                        <Skeleton className="h-12 w-36" />
                    </div>
                </div>
            </div>
            <Skeleton className="h-64 w-full" />
        </div>
    );
  }

  if (!product) {
    notFound();
  }

  return (
    <>
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight font-headline">{product.name}</h1>
              <p className="mt-4 text-muted-foreground text-lg">{product.description}</p>
            </div>

            <Card className="bg-card/50">
              <CardContent className="p-4 grid grid-cols-3 gap-4 text-center">
                  <div className="flex flex-col items-center gap-1">
                      <Zap className="w-8 h-8 text-primary"/>
                      <span className="text-sm font-medium">Low Latency</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                      <ShieldCheck className="w-8 h-8 text-primary"/>
                      <span className="text-sm font-medium">Secure</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                      <GaugeCircle className="w-8 h-8 text-primary"/>
                      <span className="text-sm font-medium">High Speed</span>
                  </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-between">
              <p className="text-4xl font-bold text-primary">{product.price > 0 ? `$${product.price}` : 'Free'}</p>
              <Button size="lg" onClick={handlePurchaseClick}>
                {product.price > 0 ? 'Purchase Now' : 'Get Now'}
              </Button>
            </div>
          </div>
        </div>

        <section id="reviews">
          <h2 className="text-3xl font-bold mb-6">User Reviews</h2>
          <Card>
            <CardContent className="p-0">
              <div className="space-y-6">
                {product.reviews.length > 0 ? (
                  product.reviews.map((review, index) => (
                    <div key={review.id}>
                      <div className="p-6">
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
                      </div>
                      {index < product.reviews.length - 1 && <Separator />}
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-muted-foreground">
                    No reviews yet. Be the first to leave a review!
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={(open) => {
        setIsDialogOpen(open);
        // Reset state when dialog is closed
        if (!open) {
          setIsSubscribed(false);
        }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{isSubscribed ? 'Thank you for subscribing!' : 'One more step!'}</DialogTitle>
            <DialogDescription>
              {isSubscribed 
                ? 'Your download is ready. Click the button below to get your files on Telegram.' 
                : 'Please subscribe to our YouTube channel to unlock the download.'
              }
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 flex flex-col gap-4">
            <Button asChild size="lg" onClick={handleSubscribeClick}>
              <Link href="https://www.youtube.com/@Panel_007" target="_blank">
                <Youtube className="mr-2" />
                Subscribe Now
              </Link>
            </Button>
            {isSubscribed ? (
                <Button asChild size="lg" variant="secondary">
                  <Link href="https://t.me/+OSdxXt2WVgJlMTdl" target="_blank">
                    <Download className="mr-2" />
                    Download
                  </Link>
                </Button>
            ) : (
              <Button size="lg" variant="secondary" onClick={handleDownloadClick}>
                <Download className="mr-2" />
                Download
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
