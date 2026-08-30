export interface PrintProduct {
  id: string;
  name: string;
  category: 'commercial' | 'publishing' | 'events' | 'stationery';
  spec: string;
  stocks: string[];
  finishes: string[];
  typicalTurnaround: string;
  description: string;
  popularQty: string;
  badge?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
  projectType: string;
}

export interface GallerySample {
  id: string;
  title: string;
  category: string;
  specs: string;
  rotation: number;
  imageUrl: string;
  caption: string;
}

export interface DirectionStep {
  title: string;
  detail: string;
  landmark: string;
}
