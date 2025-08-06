import { AppSidebar } from '@/components/app-sidebar';
import DialogDemo from '@/components/dialog';
import { DataTable } from '@/components/data-table';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { ColumnDef } from '@tanstack/react-table';
import { Delete, Edit } from 'lucide-react';
import Header from '../dashboard/header';

export type ULP = {
  aksi?: string;
  up3: string;
  ulp: string;
  alias: string;
};

const data: ULP[] = [
  {
    up3: 'Balikpapan',
    ulp: 'Tanah Grogot',
    alias: 'THGROGOT',
  },
];

const columns: ColumnDef<ULP>[] = [
  {
    id: 'no',
    header: 'No',
    cell: ({ row }) => row.index + 1,
  },
  {
    accessorKey: 'aksi',
    header: 'Aksi',
    cell: ({ }) => {
      return (
        <div className="flex items-center gap-2">
          <button className="hover:bg-slate-200 hover:text-black bg-[#106A82] p-1 rounded-md text-white">
            <Edit className="w-5 h-5" />
          </button>
          <button className="hover:bg-slate-200 hover:text-black bg-[#EA3A3A] p-1 rounded-md text-white">
            <Delete className="w-5 h-5" />
          </button>
        </div>
      );
    },
  },
  {
    accessorKey: 'up3',
    header: 'UP3',
    cell: ({ row }) => <div className="capitalize">{row.getValue('up3')}</div>,
    enableSorting: true
  },
  {
    accessorKey: 'ulp',
    header: 'ULP',
    cell: ({ row }) => <div className="capitalize">{row.getValue('ulp')}</div>,
    enableSorting: true
  },
  {
    accessorKey: 'alias',
    header: 'Alias',
    cell: ({ row }) => <div className="captalize">{row.getValue('alias')}</div>,
    enableSorting: true
  },
];

export default function MasterULP() {
  const fields=[
    {
      id: "namaULP",
      label: "Nama ULP",
      placeholder: "Masukan Nama ULP"
    },
    {
      id: "alias",
      label: "Alias pada Database",
      placeholder: "Masukan Alias"
    }
  ]

  return (
    <SidebarProvider className="font-poppins">
      <AppSidebar className="w-[200px]" />
      <SidebarInset className="bg-gradient-to-b from-[#FCFCFC] to-[#D9E3EA]">
      <Header/>

        <div className="">
          <div className="bg-white border border-[#E5E5E5] shadow-sm rounded-lg p-4 mx-5 my-5">
            <div className="flex justify-between items-center">
              <p className="font-semibold">Daftar ULP</p>

              <div className="flex items-center">
                <DialogDemo
                  button='Tambah ULP'
                  title='Tambah ULP'
                  fields={fields}
                >
                </DialogDemo>
              </div>
            </div>
            <div className="mt-5">
              <DataTable columns={columns} data={data} />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
