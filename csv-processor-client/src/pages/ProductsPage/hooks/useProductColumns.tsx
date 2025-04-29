import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from 'lucide-react';
import { useState } from 'react';

export type Product = {
  id: string;
  name: string;
  price_usd: number;
  price_brl: number;
  price_eur: number;
  price_gbp: number;
  price_jpy: number;
  expiration: string;
};

export const useProductColumns = () => {
  const [sortColumn, setSortColumn] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');

  const handleSort = (columnId: string) => {
    if (sortColumn === columnId) {
      setSortDirection((prev) => (prev === 'ASC' ? 'DESC' : 'ASC'));
    } else {
      // Start with ASC if the user changes the col
      setSortColumn(columnId);
      setSortDirection('ASC');
    }
    setSortColumn(columnId);
  };

  const GetHeader = (columnName: string, columnId: string) => (
    <span
      className="flex items-center w-fit cursor-pointer"
      onClick={() => handleSort(columnId)}
    >
      {columnName}
      <ArrowUpDown className="ml-2 h-4 w-4" />
    </span>
  );

  const columns: ColumnDef<Product>[] = [
    {
      accessorKey: 'name',
      header: ({ column }) => GetHeader('Product', column.id),
    },
    {
      accessorKey: 'price_usd',
      header: ({ column }) => GetHeader('Price USD', column.id),
      cell: ({ row }) => {
        const price_usd = parseFloat(row.getValue('price_usd'));
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(price_usd);

        return <div className="font-medium">{formatted}</div>;
      },
    },
    {
      accessorKey: 'price_brl',
      header: ({ column }) => GetHeader('Price BRL', column.id),
      cell: ({ row }) => {
        const price_brl = parseFloat(row.getValue('price_brl'));
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'BRL',
        }).format(price_brl);

        return <div className="font-medium">{formatted}</div>;
      },
    },
    {
      accessorKey: 'price_eur',
      header: ({ column }) => GetHeader('Price EUR', column.id),
      cell: ({ row }) => {
        const price_eur = parseFloat(row.getValue('price_eur'));
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'EUR',
        }).format(price_eur);

        return <div className="font-medium">{formatted}</div>;
      },
    },
    {
      accessorKey: 'price_gbp',
      header: ({ column }) => GetHeader('Price GBP', column.id),
      cell: ({ row }) => {
        const price_gbp = parseFloat(row.getValue('price_gbp'));
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'GBP',
        }).format(price_gbp);

        return <div className="font-medium">{formatted}</div>;
      },
    },
    {
      accessorKey: 'price_jpy',
      header: ({ column }) => GetHeader('Price JPY', column.id),
      cell: ({ row }) => {
        const price_jpy = parseFloat(row.getValue('price_jpy'));
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'JPY',
        }).format(price_jpy);

        return <div className="font-medium">{formatted}</div>;
      },
    },
    {
      accessorKey: 'expiration',
      header: ({ column }) => GetHeader('Expiration', column.id),
      cell: ({ row }) => {
        return (
          <div className="font-medium">
            {new Date(row.getValue('expiration')).toLocaleDateString('en-US')}
          </div>
        );
      },
    },
  ];

  return {
    columns,
    sortByColumn: sortColumn,
    sortDirection,
  };
};
