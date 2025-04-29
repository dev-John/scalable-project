import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useForm } from 'react-hook-form';

interface SearchFormData {
  name: string;
  price: string;
  expiration: string;
}

interface SearchFilterProps {
  onSubmit: (data: SearchFormData) => void;
}

export function SearchFilter({ onSubmit }: SearchFilterProps) {
  const { register, handleSubmit } = useForm<SearchFormData>({
    defaultValues: {
      name: '',
      price: '',
      expiration: '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="flex items-center py-4 space-x-3">
        <Input
          placeholder="Product Name"
          {...register('name')}
          className="max-w-sm"
        />
        <Input
          placeholder="Price"
          {...register('price')}
          className="max-w-sm w-44"
        />
        <Input
          placeholder="Expiration"
          {...register('expiration')}
          className="max-w-sm"
        />
        <Button type="submit">Find</Button>
      </div>
    </form>
  );
}
