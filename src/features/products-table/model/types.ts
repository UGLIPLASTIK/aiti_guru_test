import type { Product } from '../types';

export const headers: Partial<Record<keyof Product, string>> = {
  title: 'Наименование',
  brand: 'Вендор',
  sku: 'Артикул',
  rating: 'Оценка',
  price: 'Цена, ₽',
};
