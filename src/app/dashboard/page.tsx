'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Package, Wrench, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

// Mock data for purchased products
const purchasedProducts = [
  {
    id: 'prod_001',
    name: 'Quantum-Flux Proxy Server',
    licenseKey: 'QF-A8B2-C3D4-E5F6'
  },
  {
    id: 'prod_004',
    name: 'Sentinel-Shield Proxy Pack',
    licenseKey: 'SS-G7H8-I9J0-K1L2'
  }
];

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleCopy = (key: string) => {
    navigator.clipboard.writeText(key);
    toast({
      title: "Copied!",
      description: "License key copied to clipboard.",
    });
  };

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
        <p className="text-muted-foreground">Welcome, {user.displayName}! Here are your purchased products and services.</p>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Your Products</h2>
        {purchasedProducts.length > 0 ? (
          <div className="grid gap-6">
            {purchasedProducts.map((product) => (
              <Card key={product.id}>
                <CardHeader>
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription>Your personal license key.</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between p-4 bg-muted/30 rounded-lg m-6 mt-0">
                  <code className="font-mono text-primary text-sm md:text-base">{product.licenseKey}</code>
                  <Button variant="ghost" size="icon" onClick={() => handleCopy(product.licenseKey)}>
                    <Copy className="h-5 w-5" />
                    <span className="sr-only">Copy license key</span>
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

      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Free Services</h2>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Wrench className="w-8 h-8 text-primary" />
              <div>
                <CardTitle>License Key Recovery</CardTitle>
                <CardDescription>Lost your license key? Use our AI-powered tool to recover it instantly.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex justify-end">
            <Button asChild>
              <Link href="/recover-license">
                Go to Recovery <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
