export enum AppScreen {
  START = 'START',
  ORDER_TYPE = 'ORDER_TYPE',
  MENU = 'MENU',
  PAYMENT = 'PAYMENT',
  SUCCESS = 'SUCCESS',
  ADMIN = 'ADMIN'
}

export enum OrderType {
  EAT_IN = 'Comer Aqui',
  TAKE_OUT = 'Para Viagem',
  UNSELECTED = ''
}

export interface Product {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  image: string;
  category: 'Salgada' | 'Doce' | 'Bebida';
}

export interface CartItem {
  uniqueId: string; // For React keys
  productId: string;
  name: string;
  size: 'Pequeno' | 'Médio' | 'Grande';
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  image: string;
}

export interface AdminConfig {
  products: Product[];
}