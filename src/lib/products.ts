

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
    updatedAt: 'Updated at Sep 27',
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
      },
      {
        id: 'rev_100',
        username: 'RandomUser1',
        rating: 3,
        comment: 'This is a pretty solid update. The new lobby looks great for Diwali.',
        avatarUrl: 'https://picsum.photos/seed/201/48/48'
      },
      {
        id: 'rev_101',
        username: 'FreeFireFan',
        rating: 2,
        comment: 'Was hoping for more features, but it\'s a nice visual change. No complaints for a free item.',
        avatarUrl: 'https://picsum.photos/seed/202/48/48'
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
    updatedAt: 'Updated at Aug 8',
    rating: 2,
    views: 3000000,
    reviews: [
      {
        id: 'rev_003',
        username: 'ShadowStriker',
        rating: 2,
        comment: 'The encryption seems solid, but it added a bit of lag to my game. Good for security, not for competitive play.',
        avatarUrl: 'https://picsum.photos/seed/103/48/48'
      },
      {
        id: 'rev_102',
        username: 'HackerMan',
        rating: 3,
        comment: 'This is the real deal. My friends were amazed. Use responsibly!',
        avatarUrl: 'https://picsum.photos/seed/203/48/48'
      },
      {
        id: 'rev_103',
        username: 'EthicalHacker',
        rating: 1,
        comment: 'Be careful with this stuff. It works, but it can get you banned. Not worth the risk for me.',
        avatarUrl: 'https://picsum.photos/seed/204/48/48'
      },
      {
        id: 'rev_104',
        username: 'ProPlayer',
        rating: 2,
        comment: 'Not a fan of hacking tools. It ruins the game for everyone else.',
        avatarUrl: 'https://picsum.photos/seed/205/48/48'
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
    updatedAt: 'Updated at Jun 5',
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
      },
      {
        id: 'rev_105',
        username: 'AdvTester',
        rating: 3,
        comment: 'Getting to try new features before anyone else is awesome. The APK worked flawlessly.',
        avatarUrl: 'https://picsum.photos/seed/206/48/48'
      },
      {
        id: 'rev_106',
        username: 'BugHunter',
        rating: 2,
        comment: 'Found a few bugs, but that\'s the point of the advanced server. It was easy to install.',
        avatarUrl: 'https://picsum.photos/seed/207/48/48'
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
    updatedAt: 'Updated at Jan 6',
    rating: 3,
    views: 2500000,
    reviews: [
       {
        id: 'rev_006',
        username: 'SecurePlayer',
        rating: 3,
        comment: 'The DDoS protection is top-notch. I feel much safer playing now. The speed is great too!',
        avatarUrl: 'https://picsum.photos/seed/106/48/48'
      },
       {
        id: 'rev_107',
        username: 'FlyBoy',
        rating: 3,
        comment: 'Flying around the map is hilarious! It\'s a fun mod to mess around with.',
        avatarUrl: 'https://picsum.photos/seed/208/48/48'
      },
      {
        id: 'rev_108',
        username: 'JustForFun',
        rating: 2,
        comment: 'Doesn\'t really help you win, but it\'s super fun. Great for trolling friends.',
        avatarUrl: 'https://picsum.photos/seed/209/48/48'
      },
      {
        id: 'rev_109',
        username: 'SeriousGamer',
        rating: 1,
        comment: 'This is just a gimmick. Not useful for competitive gameplay at all.',
        avatarUrl: 'https://picsum.photos/seed/210/48/48'
      }
    ]
  },
];
