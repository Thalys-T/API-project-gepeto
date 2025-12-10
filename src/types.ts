// src/types.ts

export type OrderItem = {
  sku: string;
  quantity: number;
  price: number;
};

export type InternalOrder = {
  id: string;
  clientId: string; // quem é o cliente (pra depois escolher o conector)
  customerName: string;
  items: OrderItem[];
  totalAmount: number;
  createdAt: string; // ISO string
};
