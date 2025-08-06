import { AppSidebar } from '@/components/app-sidebar';
import DialogDemo from '@/components/dialog';
import { DataTable } from '@/components/data-table';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { ColumnDef } from '@tanstack/react-table';
import { Delete, Edit } from 'lucide-react';
import { useState } from 'react';
import Header from '../dashboard/header';

export type SubMenu = {
  aksi?: string;
  menu: string;
  parent: string;
  url: string;
};

const initialData: SubMenu[] = [
  {
    parent: 'master data',
    menu: 'UP3',
    url: 'mdata',
  },
  {
    parent: 'master data',
    menu: 'ULP',
    url: 'ulp'
  },
  {
    parent: 'master data',
    menu: 'akun',
    url: 'akun'
  },
  {
    parent: 'master data',
    menu: 'vendor',
    url: 'vendor'
  },
  {
    parent: 'master data',
    menu: 'role',
    url: 'role'
  },
  {
    parent: 'master data',
    menu: 'mcb',
    url: 'mcb'
  },
  {
    parent: 'master data',
    menu: 'kwh',
    url: 'kwh'
  },
  {
    parent: 'master data',
    menu: 'gardu',
    url: 'gardu'
  },
  {
    parent: 'menu koordinator',
    menu: 'jadwal',
    url: 'jadwal'
  },
  {
    parent: 'menu koordinator',
    menu: 'download foto',
    url: 'download-foto'
  },
  {
    parent: 'menu koordinator',
    menu: 'validasi gardu',
    url: 'validasi-gardu'
  },
  {
    parent: 'menu koordinator',
    menu: 'data duplikat',
    url: 'data-duplikat'
  },
  {
    parent:'rekapitulasi',
    menu: 'pelanggan',
    url: 'pelanggan'
  },
  {
    parent: 'rekapitulasi',
    menu: 'admin',
    url: 'admin'
  },
  {
    parent: 'rekapitulasi',
    menu: 'gardu',
    url: 'gardu'
  },
  {
    parent: 'rekapitulasi',
    menu: 'tiang',
    url: 'tiang'
  },
  {
    parent: 'rekapitulasi',
    menu: 'SR',
    url: 'sr'   
  },
  {
    parent: 'rekapitulasi',
    menu: 'SUTR',
    url: 'sutr'
  },
  {
    parent: 'menu manajemen',
    menu: 'hasil survey',
    url: 'hasil-survey'
  },
  {
    parent: 'menu manajemen',
    menu: 'validasi qc',
    url: 'validasi-qc'
  }
];

const columns: ColumnDef<SubMenu>[] = [
  {
    id: 'no',
    header: 'No',
    cell: ({ row }) => row.index + 1,
  },
  {
    accessorKey: 'aksi',
    header: 'Aksi',
    cell: () => {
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
    accessorKey: 'parent',
    header: 'Parent',
    cell: ({ row }) => <div className="capitalize">{row.getValue('parent')}</div>,
    enableSorting: true
  },
  {
    accessorKey: 'menu',
    header: 'Menu',
    cell: ({ row }) => <div className="capitalize">{row.getValue('menu')}</div>,
    enableSorting: true
  },
  {
    accessorKey: 'url',
    header: 'URL',
    cell: ({ row }) => <div className="captalize">{row.getValue('url')}</div>,
    enableSorting: true
  },
];

export default function MasterSubMenu() {
  const [data]=useState<SubMenu[]>(initialData)
  const fields=[
    {
      id: "namaSub",
      label: "Nama Sub Menu",
      placeholder: "Masukan Sub Menu"
    },
    {
      id: "urlSub",
      label: "URL Sub Menu",
      placeholder: "Masukan URL"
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
              <p className="font-semibold">Daftar Menu</p>

              <div className="flex items-center">
                <DialogDemo
                  button='Tambah Sub Menu'
                  title='Tambah Sub Menu'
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
