
'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/products';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Send, Download, Youtube } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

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
            i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/30'
          }`}
        />
      ))}
      <span className="ml-2 text-sm text-muted-foreground">
        {rating.toFixed(1)}/5
      </span>
    </div>
  );
};

export function ProductCard({ product }: ProductCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubscribeClick = () => {
    setIsSubscribed(true);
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

  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
    }
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1).replace(/\.0$/, '')}K`;
    }
    return views;
  };

  return (
    <>
      <Card className="group flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/50 hover:-translate-y-1">
        <CardHeader>
          <CardTitle className="truncate text-xl font-semibold">
            <Link href={`/product/${product.id}`} className="hover:underline">
              {product.name}
            </Link>
          </CardTitle>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <Badge variant="outline">v{product.version}</Badge>
            <span>{product.updatedAt}</span>
          </div>
        </CardHeader>
        <CardContent className="flex-grow pt-0">
          <div className="flex items-center justify-between">
            <StarRating rating={product.rating} />
            <span className="text-sm font-medium text-muted-foreground">{formatViews(product.views)} views</span>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 grid grid-cols-2 gap-2">
          <Button className="w-full" onClick={() => setIsDialogOpen(true)}>
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
          <Button asChild className="w-full" variant="secondary">
            <Link href="https://t.me/+OSdxXt2WVgJlMTdl" target="_blank">
               <Send className="mr-2 h-4 w-4" />
               Join Telegram
            </Link>
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={(open) => {
        setIsDialogOpen(open);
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
            <Button asChild size="lg" onClick={handleSubscribeClick} variant="destructive">
              <Link href="https://www.youtube.com/@Panel_007" target="_blank">
                <Youtube className="mr-2" />
                Subscribe Now
              </Link>
            </Button>
            {isSubscribed ? (
                <Button asChild size="lg" variant="default">
                  <Link href="https://t.me/+OSdxXt2WVgJlMTdl" target="_blank">
                    <Download className="mr-2" />
                    Download on Telegram
                  </Link>
                </Button>
            ) : (
              <Button size="lg" variant="secondary" onClick={handleDownloadClick}>
                <Download className="mr-2" />
                Download on Telegram
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
