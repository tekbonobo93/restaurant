import { Product, ProductCategory, Order, OrderStatus, OrderSource, PaymentMethod } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  // Bases
  { id: '1', name: 'Arroz con Menestra de Lenteja', price: 1.50, category: ProductCategory.BASE, available: true, image: 'https://picsum.photos/200/200?random=1' },
  { id: '2', name: 'Arroz con Menestra de Frejol', price: 1.50, category: ProductCategory.BASE, available: true, image: 'https://picsum.photos/200/200?random=2' },
  { id: '3', name: 'Moro de Lenteja', price: 2.00, category: ProductCategory.BASE, available: true, image: 'https://picsum.photos/200/200?random=3' },
  
  // Proteins
  { id: '4', name: 'Carne Asada', price: 3.50, category: ProductCategory.PROTEIN, available: true, image: 'https://picsum.photos/200/200?random=4' },
  { id: '5', name: 'Chuleta de Cerdo', price: 3.00, category: ProductCategory.PROTEIN, available: true, image: 'https://picsum.photos/200/200?random=5' },
  { id: '6', name: 'Pollo Asado (1/4)', price: 3.00, category: ProductCategory.PROTEIN, available: true, image: 'https://picsum.photos/200/200?random=6' },
  { id: '7', name: 'Costilla BBQ', price: 4.50, category: ProductCategory.PROTEIN, available: true, image: 'https://picsum.photos/200/200?random=7' },
  
  // Extras
  { id: '8', name: 'Porción Patacones', price: 1.50, category: ProductCategory.EXTRA, available: true, image: 'https://picsum.photos/200/200?random=8' },
  { id: '9', name: 'Maduro con Queso', price: 1.50, category: ProductCategory.EXTRA, available: true, image: 'https://picsum.photos/200/200?random=9' },
  { id: '10', name: 'Chorizo', price: 1.00, category: ProductCategory.EXTRA, available: true, image: 'https://picsum.photos/200/200?random=10' },

  // Drinks
  { id: '11', name: 'Cola 1.5L', price: 2.00, category: ProductCategory.DRINK, available: true, image: 'https://picsum.photos/200/200?random=11' },
  { id: '12', name: 'Jugo Natural', price: 1.00, category: ProductCategory.DRINK, available: true, image: 'https://picsum.photos/200/200?random=12' },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'Juan Pérez',
    items: [
      { productId: '1', productName: 'Arroz con Menestra de Lenteja', quantity: 1, price: 1.50 },
      { productId: '4', productName: 'Carne Asada', quantity: 1, price: 3.50, notes: 'Bien cocida' },
      { productId: '11', productName: 'Cola 1.5L', quantity: 1, price: 2.00 }
    ],
    total: 7.00,
    status: OrderStatus.PREPARING,
    source: OrderSource.LOCAL,
    createdAt: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago
    paymentMethod: PaymentMethod.CASH,
    tableNumber: '4'
  },
  {
    id: 'ORD-002',
    customerName: 'María Gomez',
    items: [
      { productId: '3', productName: 'Moro de Lenteja', quantity: 2, price: 2.00 },
      { productId: '5', productName: 'Chuleta de Cerdo', quantity: 2, price: 3.00 },
    ],
    total: 10.00,
    status: OrderStatus.NEW,
    source: OrderSource.WHATSAPP,
    createdAt: new Date(Date.now() - 1000 * 60 * 5), // 5 mins ago
    paymentMethod: PaymentMethod.TRANSFER,
    notes: 'Enviar cubiertos extra'
  }
];