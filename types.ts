export interface Review {
  id: number;
  user: string;
  comment: string;
  rating: number;
}

export interface Subject {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
  description: string;
  reviews: Review[];
  category: 'Science' | 'Humanities' | 'Languages' | 'Arts';
}

export interface AnalysisCriteria {
  criteria: string;
  score: string; // e.g., "5/5"
  comment: string;
}