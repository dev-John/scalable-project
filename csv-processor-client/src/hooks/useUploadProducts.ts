import { uploadProductsFile, UploadResponse } from '@/services/productsService';
import { useMutation } from '@tanstack/react-query';

export function useUploadProducts() {
  return useMutation<UploadResponse, Error, File>({
    mutationFn: uploadProductsFile,
  });
}
