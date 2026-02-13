import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../api/get-products';
import { useProductTableStore } from '../../../features/products-table/model/products-table.store';
import { buildProductsUrl } from './buld-url';

export const useProductsQuery = () => {
  const state = useProductTableStore();

  return useQuery({
    queryKey: ['products'],
    queryFn: () => {
      const url = buildProductsUrl(state);
      return getProducts(url);
    },
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
};
