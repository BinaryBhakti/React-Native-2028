export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'grid-notebook',
    categoryId: 'stationery',
    name: 'Grid Notebook',
    price: 79,
    quantity: 'A5 · 120 pages',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500&auto=format&fit=crop',
  },
  {
    id: 'fine-tip-pen',
    categoryId: 'stationery',
    name: 'Fine-Tip Study Pen',
    price: 35,
    quantity: '1 pen · 0.5 mm',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500&auto=format&fit=crop',
  },
  {
    id: 'trail-mix',
    categoryId: 'snacks',
    name: 'Library Trail Mix',
    price: 59,
    quantity: '80 g pouch',
    image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500&auto=format&fit=crop',
  },
  {
    id: 'study-chips',
    categoryId: 'snacks',
    name: 'Study Break Chips',
    price: 30,
    quantity: '45 g bag',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&auto=format&fit=crop',
  },
  {
    id: 'refill-bottle',
    categoryId: 'bottles',
    name: 'Campus Refill Bottle',
    price: 349,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop',
  },
  {
    id: 'pocket-bottle',
    categoryId: 'bottles',
    name: 'Pocket Water Bottle',
    price: 229,
    quantity: '400 ml',
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop',
  },
  {
    id: 'reading-light',
    categoryId: 'room',
    name: 'Bedside Reading Lamp',
    price: 649,
    quantity: '1 lamp',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&auto=format&fit=crop',
  },
  {
    id: 'dorm-tote',
    categoryId: 'room',
    name: 'Dorm Laundry Tote',
    price: 249,
    quantity: '1 tote · 30 L',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop',
  },
];
