export interface Destination {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  category: 'Resort' | 'City' | 'Island';
  featured?: boolean;
}

export interface Resort {
  id: string;
  slug: string;
  name: string;
  location: string;
  description: string;
  image: string;
  rating: number;
  category: 'Hotel' | 'Casino' | 'Villa';
  priceRange: '$$$' | '$$$$' | '$$$$$';
  features: string[];
}

export interface Review {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: 'Suite' | 'Dining' | 'Spa' | 'VIP';
}

export interface TravelTip {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: 'Guide' | 'Packing' | 'VIP';
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  publishedAt: string;
  author: string;
  category: string;
  readTime: string;
}

