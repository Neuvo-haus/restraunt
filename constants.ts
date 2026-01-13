import { MenuItem, GalleryItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Butter Chicken',
    description: 'Tender chicken simmered in a rich, creamy tomato and fenugreek sauce.',
    price: 24.00,
    image: 'https://picsum.photos/seed/butterchicken/400/300',
    category: 'Dinner',
    dietary: 'Non-Veg'
  },
  {
    id: '2',
    name: 'Lamb Rogan Josh',
    description: 'Slow-cooked lamb with aromatic Kashmiri spices and yogurt.',
    price: 26.50,
    image: 'https://picsum.photos/seed/roganjosh/400/300',
    category: 'Dinner',
    dietary: 'Non-Veg',
    isSpicy: true
  },
  {
    id: '3',
    name: 'Paneer Tikka Masala',
    description: 'Grilled cottage cheese cubes in a spiced onion-tomato gravy.',
    price: 22.00,
    image: 'https://picsum.photos/seed/paneer/400/300',
    category: 'Dinner',
    dietary: 'Veg'
  },
  {
    id: '4',
    name: 'Vegetable Samosa',
    description: 'Crispy pastry filled with spiced potatoes and peas (2 pcs).',
    price: 10.00,
    image: 'https://picsum.photos/seed/samosa/400/300',
    category: 'Lunch',
    dietary: 'Veg'
  },
  {
    id: '5',
    name: 'Goan Fish Curry',
    description: 'Barramundi fillet cooked in a tangy coconut and tamarind sauce.',
    price: 28.00,
    image: 'https://picsum.photos/seed/fishcurry/400/300',
    category: 'Dinner',
    dietary: 'Non-Veg',
    isSpicy: true
  },
  {
    id: '6',
    name: 'Mango Lassi',
    description: 'Refreshing yogurt drink blended with sweet mango pulp.',
    price: 6.50,
    image: 'https://picsum.photos/seed/lassi/400/300',
    category: 'Drinks',
    dietary: 'Veg'
  },
  {
    id: '7',
    name: 'Gulab Jamun',
    description: 'Deep-fried milk dumplings soaked in rose-cardamom syrup.',
    price: 12.00,
    image: 'https://picsum.photos/seed/gulab/400/300',
    category: 'Desserts',
    dietary: 'Veg'
  },
  {
    id: '8',
    name: 'Tandoori Chicken Salad',
    description: 'Grilled chicken strips on a bed of fresh greens with mint chutney dressing.',
    price: 18.00,
    image: 'https://picsum.photos/seed/tandoorisalad/400/300',
    category: 'Lunch',
    dietary: 'Non-Veg'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: '1', src: 'https://picsum.photos/seed/restaurant1/600/400', alt: 'Main Dining Hall', type: 'image', category: 'Interior' },
  { id: '2', src: 'https://picsum.photos/seed/food1/600/800', alt: 'Spices Close up', type: 'image', category: 'Food' },
  { id: '3', src: 'https://picsum.photos/seed/chef1/600/400', alt: 'Chef Plating', type: 'image', category: 'Events' },
  { id: '4', src: 'https://picsum.photos/seed/cocktail/600/600', alt: 'Signature Cocktail', type: 'image', category: 'Food' },
  { id: '5', src: 'https://picsum.photos/seed/lights/600/400', alt: 'Ambient Lighting', type: 'image', category: 'Interior' },
  { id: '6', src: 'https://picsum.photos/seed/group/600/400', alt: 'Family Dining', type: 'image', category: 'Events' },
];
