export enum OrderStatus {
  NEW = 'NUEVO',
  PREPARING = 'EN PREPARACIÓN',
  READY = 'LISTO',
  DELIVERED = 'ENTREGADO',
  CANCELLED = 'CANCELADO'
}

export enum OrderSource {
  LOCAL = 'LOCAL',
  WHATSAPP = 'WHATSAPP',
  UBER_EATS = 'UBER EATS',
  PEDIDOS_YA = 'PEDIDOS YA',
  DELIVERY_APP = 'DELIVERY PROPIO'
}

export enum PaymentMethod {
  CASH = 'EFECTIVO',
  CARD = 'TARJETA',
  TRANSFER = 'TRANSFERENCIA',
  PENDING = 'PENDIENTE'
}

export enum ProductCategory {
  BASE = 'Base', // Arroz + Menestra
  PROTEIN = 'Proteína', // Carne, Pollo, Chuleta
  EXTRA = 'Extra', // Patacones, Ensalada extra
  DRINK = 'Bebida',
  COMBO = 'Combo'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  description?: string;
  image?: string;
  available: boolean;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  notes?: string;
}

export interface Customer {
  id?: string;
  name: string;
  phone?: string;
  address?: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone?: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  source: OrderSource;
  createdAt: Date;
  notes?: string;
  paymentMethod: PaymentMethod;
  tableNumber?: string;
}

export type Role = 'ADMIN' | 'CASHIER' | 'KITCHEN';