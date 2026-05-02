export interface Trek {
  id: string;
  name: string;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Extreme';
  image: string;
  description: string;
  altitude: string;
  bestSeason: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  price: string;
  videoUrl?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  altitude: string;
  duration: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  trek: string;
  date: string;
}