import { ProductsFilters, useProducts } from '@/hooks/useProducts';
import { DataTable } from './data-table';
import { useEffect, useMemo, useState } from 'react';
import { SearchFilter } from '@/components/features/searchFilter';
import { UploadArea } from '@/components/features/uploadArea';
import { useUploadProducts } from '@/hooks/useUploadProducts';
import { Progress } from '@/components/ui/progress';
import { useProcessingEventsSSE } from '@/hooks/useProcessingEventsSSE';
import { useProductColumns } from './hooks/useProductColumns';
import { toast, Toaster } from 'sonner';
import { Loader2 } from 'lucide-react';
import { Label } from '@/components/ui/label';

interface SearchFormData {
  name: string;
  price: string;
  expiration: string;
}

export default function ProductsPage() {
  const [filters, setFilters] = useState<ProductsFilters>({});

  const { columns, sortByColumn, sortDirection } = useProductColumns();

  const sort = useMemo(() => {
    if (!sortByColumn || !sortDirection) return undefined;
    return { sortBy: sortByColumn, order: sortDirection };
  }, [sortByColumn, sortDirection]);

  const {
    data: products,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useProducts(filters, sort);
  const { mutateAsync: uploadFile, data } = useUploadProducts();
  const {
    data: processingProgress,
    completed,
    isFetching: isProcessStatusFetching,
  } = useProcessingEventsSSE(data?.processId);

  useEffect(() => {
    if (data?.processId) {
      toast('The file was successfully uploaded ✅', {
        duration: 10000,
        position: 'top-right',
      });
    }
  }, [data]);

  useEffect(() => {
    if (completed) {
      toast('The file has finished processing! ✅', {
        duration: 10000,
        position: 'top-right',
      });
    }
  }, [completed]);

  useEffect(() => {
    if (completed) refetch();
  }, [completed, refetch]);

  const onSubmit = (data: SearchFormData) => {
    setFilters({
      name: data.name || undefined,
      price: data.price || undefined,
      expiration: data.expiration || undefined,
    });
  };

  return (
    <div className="m-2">
      <div className="grid justify-items-center">
        <UploadArea
          onUpload={uploadFile}
          isProcessing={isProcessStatusFetching}
        />
        {isProcessStatusFetching && (
          <div className="w-1/2">
            <Progress value={processingProgress} />
          </div>
        )}
        {processingProgress === 100 && (
          <div className="flex mt-2">
            <Label>Hold on, we're finishing everything for you</Label>
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          </div>
        )}
      </div>

      <Toaster />

      <SearchFilter onSubmit={onSubmit} />

      <DataTable
        columns={columns}
        data={products}
        fetchNextPage={fetchNextPage}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
      />
    </div>
  );
}
