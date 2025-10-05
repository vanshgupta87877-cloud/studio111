
'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/products';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Send, Download, Youtube } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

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
      <Card className="group flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
        <CardContent className="p-4 flex-grow">
          <div className="space-y-1">
            <h3 className="text-xl font-bold truncate">{product.name}</h3>
            <p className="text-sm text-muted-foreground">APK {product.version}</p>
            <p className="text-sm text-muted-foreground">Full Unlocked</p>
          </div>
          <div className="mt-4 space-y-2">
              <p className="text-xs text-muted-foreground">{product.updatedAt}</p>
              <div className="flex items-center justify-between">
                <StarRating rating={product.rating} />
                <span className="text-sm text-muted-foreground">{formatViews(product.views)} views</span>
              </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex-col gap-2">
          <Button className="w-full" onClick={() => setIsDialogOpen(true)}>
            <Download className="mr-2 h-4 w-4" />
            Free Download
          </Button>
          <Button asChild className="w-full" variant="outline">
            <Link href="https://t.me/+OSdxXt2WVgJlMTdl" target="_blank">
               <Send className="mr-2 h-4 w-4" />
               Join Telegram Channel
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
