import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck, Zap, GaugeCircle } from 'lucide-react';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const placeholderImage = PlaceHolderImages.find(p => p.id === product.imageId);

  return (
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
            <p className="text-4xl font-bold text-primary">${product.price}</p>
            <Button size="lg" asChild>
              <Link href="/dashboard">Purchase Now</Link>
            </Button>
          </div>
          <p className="text-xs text-center text-muted-foreground">
            Purchase flow is simulated. You will be redirected to the dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}
