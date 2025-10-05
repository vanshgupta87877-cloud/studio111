
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  iconUrl: string;
  version: string;
  updatedAt: string;
  rating: number;
  views: number;
};

export const products: Product[] = [
  {
    id: 'prod_001',
    name: 'Diwali lobby Update+',
    description: 'Ultra-low latency proxy server files optimized for Free Fire. Experience unparalleled speed and stability with our Quantum-Flux technology, giving you the competitive edge.',
    price: 0,
    imageUrl: 'https://picsum.photos/seed/1/600/300',
    iconUrl: 'https://picsum.photos/seed/1/100/100',
    version: '2.4.1',
    updatedAt: 'Updated at Sep 27, 2025',
    rating: 3,
    views: 4000000,
  },
  {
    id: 'prod_002',
    name: 'Extreme Hacker',
    description: 'A complete folder package with our Ghost-Node protocol. Ensures your connection is untraceable and fully encrypted, protecting you from network-level threats.',
    price: 0,
    imageUrl: 'https://picsum.photos/seed/2/600/300',
    iconUrl: 'https://picsum.photos/seed/2/100/100',
    version: '2.4.1',
    updatedAt: 'Updated at Sep 27, 2025',
    rating: 3,
    views: 3000000,
  },
  {
    id: 'prod_003',
    name: 'FreeFire Advanced Server Apk',
    description: 'Designed for pure speed. The Velocity-Core files strip away all non-essential data processing to provide the fastest possible routing for your game traffic.',
    price: 0,
    imageUrl: 'https://picsum.photos/seed/3/600/300',
    iconUrl: 'https://picsum.photos/seed/3/100/100',
    version: '2.4.1',
    updatedAt: 'Updated at Sep 27, 2025',
    rating: 3,
    views: 5000000,
  },
  {
    id: 'prod_004',
    name: 'Flying Mode FF Ob 42 update',
    description: 'A comprehensive security and performance package. Sentinel-Shield offers top-tier DDoS protection combined with low-latency routing for a secure and smooth gaming session.',
    price: 0,
    imageUrl: 'https://picsum.photos/seed/4/600/300',
    iconUrl: 'https://picsum.photos/seed/4/100/100',
    version: '2.4.1',
    updatedAt: 'Updated at Sep 27, 2025',
    rating: 3,
    views: 2500000,
  },
];
