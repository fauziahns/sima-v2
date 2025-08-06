import { AppSidebar } from '@/components/app-sidebar';
import DialogDemo from '@/components/dialog';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { ColumnDef } from '@tanstack/react-table';
import { Delete, Edit } from 'lucide-react';
import Header from '../dashboard/header';
import { DataTable } from '@/components/data-table';

export type Gardu = {
  aksi?: string;
  nama: string;
  up3: string;
  ulp: string;
  penyulang: string;
};

const data: Gardu[] = [
  {
    nama: 'JS157P',
    up3: 'Pondokgede',
    ulp: 'Jakarta',
    penyulang: 'YUAN',
  },
];

const columns: ColumnDef<Gardu>[] = [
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
    accessorKey: 'nama',
    header: 'Nama',
    cell: ({ row }) => <div className="capitalize">{row.getValue('nama')}</div>,
    enableSorting: true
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
    cell: ({ row }) => <div className="captalize">{row.getValue('ulp')}</div>,
    enableSorting: true
  },
  {
    accessorKey: 'penyulang',
    header: 'Penyulang',
    cell: ({ row }) => <div className="captalize">{row.getValue('penyulang')}</div>,
    enableSorting: true
  },
];

export default function MasterGardu() {
  const fields=[
    {
      id: "namaGardu",
      label: "Nama Gardu",
      placeholder: "Masukan Nama Gardu"
    },
    {
      id: "penyulang",
      label: "Penyulang",
      placeholder: "Masukan Nama Penyulang"
    },
    {
      id: "latitude",
      label: "Latitude",
      placeholder: "Masukan Latitude"
    },
    {
      id: "longitutde",
      label: "Longitude",
      placeholder: "Masukan Longitude"
    },
  ]

  return (
    <SidebarProvider className="font-poppins">
      <AppSidebar className="w-[200px]" />
      <SidebarInset className="bg-gradient-to-b from-[#FCFCFC] to-[#D9E3EA]">
    <Header/>

        <div className="">
          <div className="bg-white border border-[#E5E5E5] shadow-sm rounded-lg p-4 mx-5 my-5">
            <div className="flex justify-between items-center">
              <p className="font-semibold">Daftar Gardu</p>

              <div className="flex items-center">
                <DialogDemo
                  button='Tambah Gardu'
                  title='Tambah Gardu'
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
