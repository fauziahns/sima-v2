import { AppSidebar } from '@/components/app-sidebar';
import DialogDemo from '@/components/dialog';
import { SidebarInset, SidebarProvider} from '@/components/ui/sidebar';
import { ColumnDef } from '@tanstack/react-table';
import { Delete } from 'lucide-react';
import Header from '../dashboard/header';
import { DataTable } from '@/components/data-table';

export type MCB = {
  aksi?: string;
  merk: string;
};

const data: MCB[] = [
  {
    merk: 'ACE2000',
  },
];

const columns: ColumnDef<MCB>[] = [
  {
    id: 'no',
    header: 'No',
    cell: ({ row }) => row.index + 1,
    enableSorting: true
  },
  {
    accessorKey: 'aksi',
    header: 'Aksi',
    cell: ({ }) => {
      return (
        <div className="flex items-center gap-2">
          <button className="hover:bg-slate-200 hover:text-black bg-[#EA3A3A] p-1 rounded-md text-white">
            <Delete className="w-5 h-5" />
          </button>
        </div>
      );
    },
  },
  {
    accessorKey: 'merk',
    header: 'Merk MCB',
    cell: ({ row }) => <div className="capitalize">{row.getValue('merk')}</div>,
    enableSorting: true
  },
];

export default function MasterMCB() {
  const fields=[
    {
      id: "merkMCB",
      label: "Merk MCB",
      placeholder: "Masukan Merk MCB"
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
              <p className="font-semibold">Daftar MCB</p>

              <div className="flex items-center">
                <DialogDemo 
                  button='Tambah MCB'
                  title='Tambah MCB'
                  fields={fields}/>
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
