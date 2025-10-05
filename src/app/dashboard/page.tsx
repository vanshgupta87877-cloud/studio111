'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

// Mock data for purchased products
const purchasedProducts = [
  {
    id: 'prod_001',
    name: 'Quantum-Flux Proxy Server',
  },
  {
    id: 'prod_004',
    name: 'Sentinel-Shield Proxy Pack',
  }
];

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="space-y-8">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-72" />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome, {user.displayName}! Here are your purchased products.</p>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Your Products</h2>
        {purchasedProducts.length > 0 ? (
          <div className="grid gap-6">
            {purchasedProducts.map((product) => (
              <Card key={product.id}>
                <CardHeader>
                  <CardTitle>{product.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button asChild>
                    <Link href={`/product/${product.id}`}>
                      View Product
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center p-12 flex flex-col items-center justify-center">
            <Package className="w-12 h-12 text-muted-foreground mb-4" />
            <CardTitle>No products yet</CardTitle>
            <CardDescription className="mt-2 mb-4">Start browsing to find your next competitive edge.</CardDescription>
            <Button asChild>
              <Link href="/#products">Browse Products</Link>
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
