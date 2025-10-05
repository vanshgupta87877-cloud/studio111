import { products } from '@/lib/products';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Flame } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="relative text-center py-20 md:py-32 lg:py-40 overflow-hidden rounded-xl bg-card border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/10 -z-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(10,132,49,0.2),rgba(255,255,255,0))] -z-10"></div>

        <Flame className="w-16 h-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-foreground to-muted-foreground">
          ProxyStore
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          The ultimate marketplace for high-performance Free Fire proxy files.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/#products">Browse Products</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/sign-up">Get Started</Link>
          </Button>
        </div>
      </section>

      <section id="products">
        <h2 className="text-3xl font-bold text-center mb-8">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}