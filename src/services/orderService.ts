import { delay } from '../lib/format';
import { OrderRecord } from '../types';
import { readStorage, STORAGE_KEYS, writeStorage } from './storage';

export const orderService = {
  async getOrders(): Promise<OrderRecord[]> {
    await delay(110);
    return readStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, []);
  },

  async createOrder(order: Omit<OrderRecord, 'id' | 'orderNumber' | 'createdAt'>): Promise<OrderRecord> {
    await delay(220);
    const existing = readStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, []);
    const randomNum = Math.floor(100000 + Math.random() * 899999);
    const created: OrderRecord = {
      ...order,
      id: `ord-${Date.now()}`,
      orderNumber: `HT-${randomNum}`,
      createdAt: new Date().toISOString(),
    };
    writeStorage(STORAGE_KEYS.ORDERS, [created, ...existing]);
    return created;
  },

  async getOrderByNumber(orderNumber: string): Promise<OrderRecord | undefined> {
    await delay(100);
    const existing = readStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, []);
    return existing.find((o) => o.orderNumber === orderNumber);
  },
};
