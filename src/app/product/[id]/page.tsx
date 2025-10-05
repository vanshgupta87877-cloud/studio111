
'use client';

import { useState } from 'react';
import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck, Zap, GaugeCircle, Download, Youtube } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

export default function ProductPage({ params }: { params: { id: string } }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const placeholderImage = PlaceHolderImages.find(p => p.id === product.imageId);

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

  return (
    <>
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <Card className="overflow-hidden">
            {placeholderImage && (
              <Image
                src={placeholderImage.imageUrl}
                alt={placeholderImage.description}
                data-ai-hint={placeholderImage.imageHint}
                width={800}
                height={600}
                className="object-cover w-full h-full"
              />
            )}
          </Card>
          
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
