import { ProductsFilters } from '@/hooks/useProducts';
import { api } from '@/lib/axios';
import { Product } from '@/pages/ProductsPage/hooks/useProductColumns';

export type UploadResponse = {
  message: string;
  processId: string;
};

export async function uploadProductsFile(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/products/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
}

export async function getProducts(
  filters?: ProductsFilters
): Promise<Product[]> {
  const response = await api.get('/products', {
    params: filters,
  });
  return response.data;
}
