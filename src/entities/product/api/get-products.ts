import { type Product } from '../../../features/products-table/types';

export const getProducts = async (url: string): Promise<Product[]> => {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }

  const data = await res.json();

  return data.products;
};
