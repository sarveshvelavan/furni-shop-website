export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum CollectionType {
  BESPOKE = 'Bespoke',
  MODERN = 'Modern',
  VINTAGE = 'Vintage',
}