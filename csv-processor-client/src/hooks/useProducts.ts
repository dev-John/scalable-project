import { useInfiniteQuery } from '@tanstack/react-query';
import { getProducts } from '@/services/productsService';

const DEFAULT_LIMIT = 30;

export interface ProductsFilters {
  name?: string;
  price?: string;
  expiration?: string;
  limit?: number;
  offset?: number;
}

export function useProducts(
  filters?: ProductsFilters,
  sort?: { sortBy: string; order: string }
) {
  const formattedFilters = {
    ...filters,
    ...(sort ? sort : {}),
  };

  const getProductsQuery = async (pageParam = 0) => {
    const data = await getProducts({
      ...formattedFilters,
      limit: DEFAULT_LIMIT,
      offset: pageParam,
    });

    return {
      data,
    };
  };

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
    refetch,
  } = useInfiniteQuery({
    queryKey: ['products', formattedFilters],
    queryFn: ({ pageParam }) => getProductsQuery(pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.data.length < DEFAULT_LIMIT) {
        return undefined; // data is over
      }
      return allPages.length;
    },
    staleTime: 1000 * 60 * 5, // 5 min
  });

  return {
    data: data?.pages.flatMap((page) => page.data) ?? [],
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
    refetch,
  };
}
