export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
};

export const products: Product[] = [
  {
    id: 'prod_001',
    name: 'Quantum-Flux Proxy Server',
    description: 'Ultra-low latency proxy server files optimized for Free Fire. Experience unparalleled speed and stability with our Quantum-Flux technology, giving you the competitive edge.',
    price: 19.99,
    imageId: '1',
  },
  {
    id: 'prod_002',
    name: 'Ghost-Node Secure Folder',
    description: 'A complete folder package with our Ghost-Node protocol. Ensures your connection is untraceable and fully encrypted, protecting you from network-level threats.',
    price: 29.99,
    imageId: '2',
  },
  {
    id: 'prod_003',
    name: 'Velocity-Core Proxy Files',
    description: 'Designed for pure speed. The Velocity-Core files strip away all non-essential data processing to provide the fastest possible routing for your game traffic.',
    price: 14.99,
    imageId: '3',
  },
  {
    id: 'prod_004',
    name: 'Sentinel-Shield Proxy Pack',
    description: 'A comprehensive security and performance package. Sentinel-Shield offers top-tier DDoS protection combined with low-latency routing for a secure and smooth gaming session.',
    price: 24.99,
    imageId: '4',
  },
];
