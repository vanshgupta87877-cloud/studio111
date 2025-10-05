
'use client';

import { useState, useEffect } from 'react';
import { products, type Product } from '@/lib/products';
import { notFound, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ShieldCheck, Zap, GaugeCircle, Download, Youtube, Star, User } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useUser } from '@/firebase';
import { Textarea } from '@/components/ui/textarea';

const StarRating = ({ rating, onRatingChange, interactive = false }: { rating: number; onRatingChange?: (rating: number) => void; interactive?: boolean }) => {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => {
        const ratingValue = i + 1;
        return (
          <Star
            key={i}
            className={`w-5 h-5 cursor-pointer transition-colors ${
              interactive
                ? ratingValue <= (hoverRating || rating)
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-500 hover:text-yellow-300'
                : i < rating
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-muted-foreground/30'
            }`}
            onClick={() => onRatingChange?.(ratingValue)}
            onMouseEnter={() => interactive && setHoverRating(ratingValue)}
            onMouseLeave={() => interactive && setHoverRating(0)}
          />
        );
      })}
    </div>
  );
};

const ReviewForm = ({ productId }: { productId: string }) => {
  const { user } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!user) {
    return (
      <div className="text-center text-muted-foreground p-6 border rounded-lg bg-card">
        <p>You must be logged in to leave a review.</p>
        <Button variant="link" className="px-0 text-primary" onClick={() => router.push('/sign-up')}>
          Log in or Sign up
        </Button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      toast({
        title: 'Rating Required',
        description: 'Please select a star rating.',
        variant: 'destructive',
      });
      return;
    }
     if (comment.trim() === '') {
      toast({
        title: 'Comment Required',
        description: 'Please share your thoughts in the comment.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);
    // In a real application, you would save this to your database.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: 'Review Submitted',
      description: 'Thank you for your feedback!',
    });

    setRating(0);
    setComment('');
    setIsSubmitting(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Write a Review</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-4">
             <Avatar>
              <AvatarFallback>
                {user.displayName?.charAt(0).toUpperCase() ?? <User />}
              </AvatarFallback>
            </Avatar>
            <div className='flex items-center gap-2'>
              <span className="text-sm font-medium">Your Rating:</span>
              <StarRating rating={rating} onRatingChange={setRating} interactive />
            </div>
          </div>
          <Textarea
            placeholder="Share your thoughts about this product..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            disabled={isSubmitting}
          />
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Review'}
          </Button>
        </form>
      </CardContent>
    </Card>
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
  
  if (product === undefined) {
    return (
        <div className="max-w-5xl mx-auto space-y-12">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                <Skeleton className="aspect-video w-full rounded-xl" />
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
      <div className="max-w-5xl mx-auto space-y-16">
        <div className="grid md:grid-cols-2 gap-12">
           <div className="flex items-center justify-center bg-card rounded-xl border p-4">
              <p className="text-muted-foreground">Product Image Placeholder</p>
           </div>
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight font-headline">{product.name}</h1>
              <p className="mt-4 text-muted-foreground text-lg">{product.description}</p>
            </div>

            <Card className="bg-card/50">
              <CardContent className="p-6 grid grid-cols-3 gap-4 text-center">
                  <div className="flex flex-col items-center gap-2">
                      <Zap className="w-8 h-8 text-primary"/>
                      <span className="text-sm font-medium">Low Latency</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                      <ShieldCheck className="w-8 h-8 text-primary"/>
                      <span className="text-sm font-medium">Secure</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                      <GaugeCircle className="w-8 h-8 text-primary"/>
                      <span className="text-sm font-medium">High Speed</span>
                  </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-between">
              <p className="text-4xl font-bold text-primary">{product.price > 0 ? `$${product.price}` : 'Free'}</p>
              <Button size="lg" onClick={handlePurchaseClick}>
                <Download className="mr-2" />
                {product.price > 0 ? 'Purchase Now' : 'Get Now'}
              </Button>
            </div>
          </div>
        </div>

        <section id="reviews">
          <h2 className="text-3xl font-bold mb-6">User Reviews</h2>
          <div className="space-y-8">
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
            <ReviewForm productId={product.id} />
          </div>
        </section>
      </div>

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
                Subscribe on YouTube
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
