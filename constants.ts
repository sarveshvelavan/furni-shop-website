import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'The Lounge Chair',
    category: 'Seating',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800',
    description: 'Ergonomic wooden curves meeting premium fabric.',
  },
  {
    id: '2',
    name: 'Oak Sideboard',
    category: 'Storage',
    price: 2400,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800',
    description: 'Minimalist storage solution for the modern home.',
  },
  {
    id: '3',
    name: 'Japandi Lamp',
    category: 'Lighting',
    price: 350,
    image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=800',
    description: 'Soft lighting with a natural touch.',
  },
  {
    id: '4',
    name: 'Artisan Table',
    category: 'Dining',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=800',
    description: 'Hand-crafted from reclaimed oak.',
  },
  {
    id: '5',
    name: 'Velvet Rocker',
    category: 'Seating',
    price: 950,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800',
    description: 'A modern take on the classic rocking chair.',
  },
  {
    id: '6',
    name: 'Ceramic Vase',
    category: 'Decor',
    price: 180,
    image: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&q=80&w=800',
    description: 'Hand-thrown clay with a matte finish.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Collection', href: '#collection' },
  { label: 'Contact', href: '#contact' },
];