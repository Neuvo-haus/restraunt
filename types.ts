export type Theme = 'light' | 'dark';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Lunch' | 'Dinner' | 'Desserts' | 'Drinks';
  dietary: 'Veg' | 'Non-Veg';
  isSpicy?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  type: 'image' | 'video';
  category: 'Interior' | 'Food' | 'Events';
}

export interface ReservationForm {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
}
