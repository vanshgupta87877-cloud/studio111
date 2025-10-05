import { products } from '@/lib/products';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary">
          ProxyStore
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          The ultimate marketplace for high-performance Free Fire proxy files.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/#products">Browse Products</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/sign-up">Sign Up Now</Link>
          </Button>
        </div>
      </section>

      <section className="mb-12">
        <Image
          src="https://media.sportstiger.com/media/vip-proxy-server-free-fire-download-is-it-really-safe-or-a-risky-trap-sportstiger-1758438529382-large.webp"
          alt="Free Fire Proxy Server"
          width={1200}
          height={675}
          className="rounded-lg shadow-lg mx-auto"
          data-ai-hint="gaming poster"
          priority
        />
      </section>

      <section id="products">
        <h2 className="text-3xl font-bold text-center mb-8">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
