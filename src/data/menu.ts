export type MenuItem = {
  id: string;
  name: string;
  category: 'Mains' | 'Salads';
  price: number;
  prepMinutes: number;
  photo: number;
  description: string;
};

export const menu: MenuItem[] = [
  {
    id: 'plov', name: 'Plov', category: 'Mains', price: 65000, prepMinutes: 60,
    photo: require('../../assets/photos/plov.jpg'),
    description: 'Rice with slow-cooked meat, carrots and fragrant spices.',
  },
  {
    id: 'samsa', name: 'Samsa', category: 'Mains', price: 18000, prepMinutes: 35,
    photo: require('../../assets/photos/samsa.jpg'),
    description: 'Golden pastry with a savory meat and onion filling.',
  },
  {
    id: 'achichuk', name: 'Achichuk', category: 'Salads', price: 25000, prepMinutes: 15,
    photo: require('../../assets/photos/salad.jpg'),
    description: 'Fresh tomato, cucumber and onion salad.',
  },
];
export function priceText(price: number) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS';
}
