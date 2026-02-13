import { type ProductTableState } from '../../../features/products-table/model/products-table.store';

export const buildProductsUrl = (state: ProductTableState) => {
  const url = new URL('https://dummyjson.com/products');

  url.searchParams.set('limit', String(state.limit));

  if (state.sortBy) {
    url.searchParams.set('sortBy', state.sortBy);
    url.searchParams.set('order', state.order ?? 'asc');
  }

  return url.toString();
};
