import { Pagination } from '@heroui/pagination';
import type { Row } from '@tanstack/react-table';
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  selectRowsFn,
  useReactTable,
  type ColumnDef,
} from '@tanstack/react-table';
import { useMemo, useState, type JSX } from 'react';
import { useUIStore } from '../../../app/providers/store/ui.store';
import AddIcon from '../../../assets/AddVector.svg';
import RefreshIcon from '../../../assets/RefreshArrows.svg';
import { useProductsQuery } from '../../../entities/product/model/use-products-query';
import Ellipses from '../../../icons/Ellipses';
import PlusIcon from '../../../icons/PlusIcon';
import CustomCheckbox from '../../../shared/ui/CustomCheckbox/CustomCheckbox';
import DefaultContainer from '../../../shared/ui/DefaultContainer/DefaultContainer';
import { ImageWithPlaceholder } from '../../../shared/ui/ImageFromRowTable/ImageFromRowTable';
import { capitalize } from '../../../shared/utils/capitilizeFn';
import { useProductTableStore } from '../model/products-table.store';
import { headers } from '../model/types';
import type { Product } from '../types';

const ProductsTable = () => {
  const { data = [], isLoading, isError, refetch } = useProductsQuery();
  const { toggleProductAddModal } = useUIStore();

  const setSort = useProductTableStore((s) => s.setSort);

  const customCells = useMemo<
    Partial<Record<keyof Product, (row: Row<Product>) => JSX.Element>>
  >(
    () => ({
      price: (row) => {
        const price = Math.floor(row.original.price * 77);
        const formattedInteger = price.toLocaleString('ru-RU');

        return (
          <span>
            {formattedInteger}
            <span className="text-textgray">, 00</span>
          </span>
        );
      },
      rating: (row) => {
        const lowRating = row.original.rating < 3;
        return (
          <span>
            <span className={lowRating ? 'text-lowraiting' : ''}>
              {Number(row.original.rating.toFixed(1))}
            </span>
            /5
          </span>
        );
      },
      brand: (row) => <strong>{row.original.brand}</strong>,
      title: (row) => {
        const titleValue = row.original.title;
        const category = row.original.category;
        const image = row.original.images[0];

        return (
          <div className="py-4 text-left flex flex-row gap-3 items-center">
            <ImageWithPlaceholder className="w-10 h-10" src={image} alt="" />
            <div className="flex flex-col">
              <span className="font-medium">{titleValue}</span>
              <span className="text-sm text-gray-500">
                {capitalize(category)}
              </span>
            </div>
          </div>
        );
      },
    }),
    [],
  );

  // const customCells: Partial<
  //   Record<keyof Product, (row: Row<Product>) => JSX.Element>
  // > = {
  //   price: (row) => {
  //     const price = Math.floor(row.original.price * 77);
  //     const formattedInteger = price.toLocaleString('ru-RU');

  //     return (
  //       <span>
  //         {formattedInteger}
  //         <span className="text-textgray">, 00</span>
  //       </span>
  //     );
  //   },
  //   rating: (row) => {
  //     const lowRating = row.original.rating < 3;
  //     return (
  //       <span>
  //         <span className={lowRating ? 'text-lowraiting' : ''}>
  //           {Number(row.original.rating.toFixed(1))}
  //         </span>
  //         /5
  //       </span>
  //     );
  //   },
  //   brand: (row) => <strong>{row.original.brand}</strong>,
  //   title: (row) => {
  //     const titleValue = row.original.title;

  //     const category = row.original.category;
  //     const image = row.original.images[0];

  //     return (
  //       <div className="py-4 text-left flex flex-row gap-3 items-center">
  //         <ImageWithPlaceholder className="w-10 h-10" src={image} alt="" />
  //         <div className="flex flex-col">
  //           <span className="font-medium">{titleValue}</span>
  //           <span className="text-sm text-gray-500">
  //             {capitalize(category)}
  //           </span>
  //         </div>
  //       </div>
  //     );
  //   },
  // };

  const dynamicColumns = useMemo<ColumnDef<Product>[]>(
    () =>
      Object.keys(headers).map((key) => {
        const accessorKey = key as keyof Product;

        return {
          accessorKey,
          header: headers[accessorKey],
          cell: ({ row }: { row: Row<Product> }) =>
            customCells[accessorKey]
              ? customCells[accessorKey]!(row)
              : String(row.original[accessorKey]),
        };
      }),
    [customCells],
  );

  const columns = useMemo(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <CustomCheckbox
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={table.getIsSomePageRowsSelected()}
            onChangefn={table.getToggleAllPageRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <CustomCheckbox
            checked={row.getIsSelected()}
            onChangefn={row.getToggleSelectedHandler()}
          />
        ),
        size: 40,
      },
      ...dynamicColumns,
      {
        id: 'actions',
        header: '',
        cell: ({ row }: { row: Row<Product> }) => (
          <div className="flex gap-9 justify-center">
            <button
              className="flex items-center justify-center px-3 py-1 bg-btncolor rounded-2xl hover:bg-blue-600 transition w-13 h-7 click-anim"
              onClick={() => console.log(row.original.sku)}
            >
              <PlusIcon />
            </button>
            <button
              className="w-7 h-7 rounded-full border-2 border-textgray flex items-center justify-center
                   hover:rotate-90 transition click-anim"
              onClick={() => console.log('Actions')}
            >
              <Ellipses />
            </button>
          </div>
        ),
      },
    ],
    [dynamicColumns],
  );

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),

    state: {
      pagination,
    },
  });

  const selectedRows = selectRowsFn(table, table.getRowModel());

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading products</div>;

  const start = pagination.pageIndex * pagination.pageSize + 1;

  const end = Math.min(
    (pagination.pageIndex + 1) * pagination.pageSize,
    data.length,
  );

  return (
    <DefaultContainer>
      <table className="w-full pl-10">
        <thead>
          <tr>
            <th colSpan={columns.length} style={{ textAlign: 'left' }}>
              <div className="flex justify-between">
                <div className="text-xl">Все позиции</div>
                <div className="flex gap-5">
                  <button
                    onClick={() => refetch()}
                    className="cursor-pointer border w-10 h-10 border-solid border-border rounded-md flex items-center justify-center click-anim"
                  >
                    <img src={RefreshIcon} alt="refresh" />
                  </button>
                  <button
                    onClick={toggleProductAddModal}
                    className="flex gap-2 cursor-pointer h-10 px-5 bg-btncolor rounded-md text-white items-center click-anim"
                  >
                    <img src={AddIcon} alt="refresh" />
                    <div>Добавить</div>
                  </button>
                </div>
              </div>
            </th>
          </tr>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr
              className="border-b border-textgray text-textgray"
              key={headerGroup.id}
            >
              {headerGroup.headers.map((header) => {
                return (
                  <th
                    onClick={() => {
                      setSort(header.id as keyof Product);
                      refetch();
                    }}
                    className={`py-6 pl-4 cursor-pointer ${header.id === 'title' ? 'text-left pl-3' : 'text-center'}`}
                    key={header.id}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => {
            const isSelected = selectedRows.rows.find((r) => r.id === row.id);
            return (
              <tr
                className={`border-b border-textgray border-l-3 ${isSelected ? 'border-l-checkbox-color' : 'border-l-transparent'}`}
                key={row.id}
              >
                {row.getVisibleCells().map((cell) => (
                  <td className="pl-4 text-center" key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>

        <tfoot>
          <tr>
            <td className="pt-10" colSpan={data.length}>
              <div className="flex justify-between">
                <div>
                  <span className="text-textgray">Показано </span>
                  {start}-{end}
                  <span className="text-textgray"> из </span>
                  {data.length}
                </div>
                <Pagination
                  showControls
                  classNames={{
                    item: 'bg-pagination',
                    cursor: 'bg-indigo-600',
                  }}
                  page={pagination.pageIndex + 1}
                  onChange={(page) => {
                    setPagination((prev) => ({ ...prev, pageIndex: page - 1 }));
                  }}
                  total={Math.ceil(data.length / pagination.pageSize)}
                />
              </div>
            </td>
          </tr>
        </tfoot>
      </table>
    </DefaultContainer>
  );
};

export default ProductsTable;
