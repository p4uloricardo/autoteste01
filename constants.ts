import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Cone de Pepperoni',
    description: 'Queijo mussarela, pepperoni crocante e molho especial.',
    basePrice: 18.90,
    image: 'https://picsum.photos/id/1084/400/400', // Walrus implies meaty/fatty? close enough for placeholder
    category: 'Salgada'
  },
  {
    id: '2',
    name: 'Cone Frango com Catupiry',
    description: 'Frango desfiado temperado com o autêntico Catupiry.',
    basePrice: 19.90,
    image: 'https://picsum.photos/id/835/400/400',
    category: 'Salgada'
  },
  {
    id: '3',
    name: 'Cone Quatro Queijos',
    description: 'Mussarela, provolone, parmesão e gorgonzola.',
    basePrice: 21.90,
    image: 'https://picsum.photos/id/292/400/400', // Food related
    category: 'Salgada'
  },
  {
    id: '4',
    name: 'Cone Chocolate com Morango',
    description: 'Chocolate ao leite derretido com pedaços de morango fresco.',
    basePrice: 16.90,
    image: 'https://picsum.photos/id/429/400/400', // Fruit
    category: 'Doce'
  },
  {
    id: '5',
    name: 'Cone Romeu e Julieta',
    description: 'Creme de goiabada com queijo minas.',
    basePrice: 15.90,
    image: 'https://picsum.photos/id/493/400/400', // Strawberry looking
    category: 'Doce'
  },
  {
    id: '6',
    name: 'Coca-Cola Lata',
    description: '350ml gelada.',
    basePrice: 6.00,
    image: 'https://picsum.photos/id/437/400/400', // Drink related context
    category: 'Bebida'
  },
  {
    id: '7',
    name: 'Suco de Laranja',
    description: 'Natural 500ml.',
    basePrice: 9.00,
    image: 'https://picsum.photos/id/517/400/400',
    category: 'Bebida'
  }
];