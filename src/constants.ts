import { Destination, Resort, Review, TravelTip } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: '1',
    slug: 'genting',
    name: 'Genting Highlands',
    tagline: "Malaysia's Luxury Escape",
    description: "Perched atop the Titiwangsa Mountains, Resorts World Genting offers a cool, misty retreat with world-class entertainment and luxury.",
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc18a593?auto=format&fit=crop&q=80&w=1200',
    category: 'Resort',
    featured: true
  },
  {
    id: '2',
    slug: 'macau',
    name: 'Macau',
    tagline: "The Las Vegas of Asia",
    description: "A dazzling blend of Portuguese heritage and ultra-modern casino resorts, Macau is the ultimate destination for high-stakes luxury.",
    image: 'https://images.unsplash.com/photo-1589197331516-4d8458bb8a5e?auto=format&fit=crop&q=80&w=1200',
    category: 'City'
  },
  {
    id: '3',
    slug: 'singapore',
    name: 'Singapore',
    tagline: "The Garden City's Icon",
    description: "From the gravity-defying Marina Bay Sands to Michelin-starred street food, Singapore redefines urban luxury.",
    image: 'https://images.unsplash.com/photo-1525625239514-75b4b92bdeee?auto=format&fit=crop&q=80&w=1200',
    category: 'City'
  },
  {
    id: '4',
    slug: 'las-vegas',
    name: 'Las Vegas',
    tagline: "Where Excess is Everything",
    description: "The world's entertainment capital, where every resort is a world unto itself and the lights never dim.",
    image: 'https://images.unsplash.com/photo-1605833559746-6d16fd329df5?auto=format&fit=crop&q=80&w=1200',
    category: 'City'
  }
];

export const RESORTS: Resort[] = [
  {
    id: 'r1',
    slug: 'resorts-world-genting',
    name: 'Resorts World Genting',
    location: 'Genting Highlands, Malaysia',
    description: 'An integrated resort featuring seven hotels, theme parks, and the premier casino destination in Malaysia.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200',
    rating: 4.8,
    category: 'Casino',
    priceRange: '$$$$',
    features: ['Casino', 'Theme Park', 'Luxury Shopping', 'Fine Dining']
  },
  {
    id: 'r2',
    slug: 'marina-bay-sands',
    name: 'Marina Bay Sands',
    location: 'Singapore',
    description: 'Home to the world\'s largest rooftop infinity pool, offering unparalleled views of the Singapore skyline.',
    image: 'https://images.unsplash.com/photo-1562602833-0f4ab2fc46e3?auto=format&fit=crop&q=80&w=1200',
    rating: 4.9,
    category: 'Hotel',
    priceRange: '$$$$$',
    features: ['Infinity Pool', 'Casino', 'ArtScience Museum', 'Celebrity Chefs']
  },
  {
    id: 'r3',
    slug: 'wynn-macau',
    name: 'Wynn Macau',
    location: 'Macau, SAR China',
    description: 'The first integrated resort in Asia inspired by the luxury and elegance of Las Vegas.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
    rating: 4.9,
    category: 'Casino',
    priceRange: '$$$$$',
    features: ['Performance Lake', 'Michelin Dining', 'Designer Boutiques']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev1',
    slug: 'genting-grand-suite',
    title: 'Genting Grand Suite: A Night in Luxury',
    excerpt: 'Experience the pinnacle of highland hospitality in the newly renovated Grand Suites.',
    content: 'The Genting Grand Suite represents the absolute peak of luxury at Resorts World Genting...',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200',
    author: 'Julian Vane',
    date: 'March 15, 2024',
    category: 'Suite'
  },
  {
    id: 'rev2',
    slug: 'michelin-macau',
    title: 'Michelin Dining in Macau\'s Casinos',
    excerpt: 'A journey through the three-starred temples of gastronomy in the heart of Macau.',
    content: 'Macau holds one of the highest densities of Michelin stars in the world...',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200',
    author: 'Elena Rossi',
    date: 'April 2, 2024',
    category: 'Dining'
  },
  {
    id: 'rev3',
    slug: 'vip-helicopter-transfer',
    title: 'The Ultimate Arrival: Helicopter Transfers',
    excerpt: 'Why drive when you can soar? We review the private helicopter services to the world\'s top resorts.',
    content: 'Arrival is the first chapter of your luxury story...',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1200',
    author: 'Marcus Thorne',
    date: 'February 28, 2024',
    category: 'VIP'
  }
];

export const TRAVEL_TIPS: TravelTip[] = [
  {
    id: 'tip1',
    title: 'How to Get VIP Treatment at Check-in',
    excerpt: 'The secret handshakes and subtle cues that lead to room upgrades and exclusive perks.',
    content: 'Luxury is often about the things that aren\'t on the menu...',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
    category: 'VIP'
  },
  {
    id: 'tip2',
    title: 'Packing Guide for Casino Resorts',
    excerpt: 'From poolside chic to black-tie ready: what to bring for a high-stakes weekend.',
    content: 'The dress code at modern integrated resorts is a delicate balance...',
    image: 'https://images.unsplash.com/photo-1520004434532-668416a08753?auto=format&fit=crop&q=80&w=1200',
    category: 'Packing'
  }
];
