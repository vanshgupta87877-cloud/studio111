

export type Review = {
  id: string;
  username: string;
  rating: number;
  comment: string;
  avatarUrl: string;
};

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
  reviews: Review[];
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
    reviews: [
      {
        id: 'rev_001',
        username: 'GamerPro123',
        rating: 3,
        comment: 'Good performance, but setup was a bit tricky. Once it\'s running, it\'s smooth sailing.',
        avatarUrl: 'https://picsum.photos/seed/101/48/48'
      },
      {
        id: 'rev_002',
        username: 'NoobMaster69',
        rating: 2,
        comment: 'I noticed a slight improvement, but not as much as I expected. It\'s okay for a free tool.',
        avatarUrl: 'https://picsum.photos/seed/102/48/48'
      }
    ]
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
    rating: 2,
    views: 3000000,
    reviews: [
      {
        id: 'rev_003',
        username: 'ShadowStriker',
        rating: 2,
        comment: 'The encryption seems solid, but it added a bit of lag to my game. Good for security, not for competitive play.',
        avatarUrl: 'https://picsum.photos/seed/103/48/48'
      }
    ]
  },
  {
    id: 'prod_003',
    name: 'FreeFire Advanced Server Apk',
    description: 'Designed for pure speed. The Velocity-Core files strip away all non-essential data processing to provide the fastest possible routing for your game traffic.',
    price: 0,
    imageUrl: 'https://picsum.photos/seed/3/600/300',
    iconUrl: 'https://picsum.photos/seed/3/100/100',
    version: '2.4_1',
    updatedAt: 'Updated at Sep 27, 2025',
    rating: 3,
    views: 5000000,
    reviews: [
      {
        id: 'rev_004',
        username: 'SpeedDemon',
        rating: 3,
        comment: 'Wow, this is fast! My ping has never been lower. Highly recommended for serious players.',
        avatarUrl: 'https://picsum.photos/seed/104/48/48'
      },
      {
        id: 'rev_005',
        username: 'LaggyLuke',
        rating: 2,
        comment: 'It helped a bit, but I still get lag spikes. Maybe it\'s my internet.',
        avatarUrl: 'https://picsum.photos/seed/105/48/48'
      }
    ]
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
    reviews: [
       {
        id: 'rev_006',
        username: 'SecurePlayer',
        rating: 3,
        comment: 'The DDoS protection is top-notch. I feel much safer playing now. The speed is great too!',
        avatarUrl: 'https://picsum.photos/seed/106/48/48'
      }
    ]
  },
];
