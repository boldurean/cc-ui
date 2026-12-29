import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Button } from '@/registry/default/ui/button';
import { DataTable, DataTableRows } from '@/registry/default/ui/data-table';
import {
  Sheet,
  SheetCreateHandle,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';

type Laptop = { code: string; person: string; site: string };

const details = SheetCreateHandle<Laptop>();
const column = columnsFor<Laptop>();

const columns = column.columns([
  column.accessor('code', {
    header: 'Laptop',
    cell: ({ row }) => (
      <SheetTrigger
        handle={details}
        payload={row.original}
        render={<Button className="-mx-2.5" size="sm" variant="ghost" />}
      >
        {row.original.code}
      </SheetTrigger>
    ),
  }),
  column.accessor('person', { header: 'Person' }),
]);

export const Laptops = ({ laptops }: { laptops: Laptop[] }) => {
  const table = useDataTable({ data: laptops, columns, getRowId: ({ code }) => code });

  return (
    <>
      <DataTable table={table}>
        <DataTableRows aria-label="Laptops" />
      </DataTable>
      <Sheet handle={details}>
        {({ payload: laptop }) => (
          <SheetPopup>
            <SheetHeader>
              <SheetTitle>{laptop?.code}</SheetTitle>
            </SheetHeader>
            <SheetPanel>
              {laptop?.person} in {laptop?.site}
            </SheetPanel>
          </SheetPopup>
        )}
      </Sheet>
    </>
  );
};
