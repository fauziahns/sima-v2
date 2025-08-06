import { AppSidebar } from '@/components/app-sidebar';
import SheetDemo from '@/components/sheet-demo';
import { Combobox } from '@/components/ui/combobox';
import { Label } from '@/components/ui/label';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { ColumnDef } from '@tanstack/react-table';
import { ChartColumn, Delete, Edit, LockKeyholeOpen } from 'lucide-react';
import Header from '../dashboard/header';
import { DataTable } from '@/components/data-table';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@radix-ui/react-tooltip';

export type Akun = {
  id: string;
  aksi?: string;
  nama: string;
  up3: string;
  ulp: string;
  role: string;
};

const data: Akun[] = [
  {
    id: '1',
    nama: 'Abiyoso Pangestu',
    up3: 'Bangka',
    ulp: 'Toboali',
    role: 'Surveyor',
  },
  {
    id: '1',
    nama: 'Fauziah Nur Syifa',
    up3: 'Bangka',
    ulp: 'Toboali',
    role: 'Surveyor',
  },
  {
    id: '2',
    nama: 'Acep Rahmat',
    up3: 'Lenteng Agung',
    ulp: 'Jakarta',
    role: 'Super Admin',
  },
];

const columns: ColumnDef<Akun>[] = [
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
        <TooltipProvider>
          <div className="flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="hover:bg-slate-200 hover:text-black bg-[#106A82] p-1 rounded-md text-white transition">
                    <Edit className="w-5 h-5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent
                  className="bg-white text-black rounded-lg px-3 py-1 text-sm shadow-lg border border-gray-200"
                  sideOffset={5}
                >
                  Edit
                </TooltipContent>
              </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button className="hover:bg-slate-200 hover:text-black bg-[#106A82] p-1 rounded-md text-white transition">
                      <LockKeyholeOpen className="w-5 h-5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent
                    className="bg-white text-black rounded-lg px-3 py-1 text-sm shadow-lg border border-gray-200"
                    sideOffset={5}
                  >
                    Atur Izin
                  </TooltipContent>
              </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button className="hover:bg-slate-200 hover:text-black bg-[#106A82] p-1 rounded-md text-white transition">
                      <ChartColumn className="w-5 h-5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent
                    className="bg-white text-black rounded-lg px-3 py-1 text-sm shadow-lg border border-gray-200"
                    sideOffset={5}
                  >
                    Statistik
                  </TooltipContent>
              </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button className="hover:bg-slate-200 hover:text-black bg-red-500 p-1 rounded-md text-white transition">
                      <Delete className="w-5 h-5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent
                    className="bg-white text-black rounded-lg px-3 py-1 text-sm shadow-lg border border-gray-200"
                    sideOffset={5}
                  >
                    Hapus
                  </TooltipContent>
              </Tooltip>
          </div>
        </TooltipProvider>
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
    accessorKey: 'role',
    header: 'Role',
    cell: ({ row }) => <div className="captalize">{row.getValue('role')}</div>,
    enableSorting: true
  },
];

export default function MasterAkun() {
  const fields = [
    {
      id: "username",
      label: "Username",
      placeholder: "Masukan Username"
    },
    {
      id: "password",
      label: "Password",
      type: "password",
      placeholder: "Masukan Password"
    },
    {
      id: "namaLengkap",
      label: "Nama Lengkap",
      placeholder: "Masukan Nama Lengkap"
    },
    {
      id: "email",
      label: "Email",
      placeholder: "Masukan Email"
    }
  ]

  const up3 = [
    { value: "Tanah Grogot", label: "Tanah Grogot" },
    { value: "Leuwigajah", label: "Leuwigajah" },
    { value: "Kademagan", label: "Kademagan" },
  ];

  const handleUP3Select = (value: string) => {
    console.log("Selected framework:", value);
  };

  return (
    <SidebarProvider className="font-poppins">
      <AppSidebar className="w-[200px]" />
      <SidebarInset className="bg-gradient-to-b from-[#FCFCFC] to-[#D9E3EA]">
      <Header/>

        <div className="">
          <div className="bg-white border border-[#E5E5E5] shadow-sm rounded-lg p-4 mx-5 my-5">
            <div className="flex justify-between items-center">
              <p className="font-semibold">Daftar Akun</p>

              <div className="flex items-center">
                <SheetDemo
                  button='Tambah User'
                  title='Tambah User'
                  fields={fields}>
                  <div className="grid grid-cols-5 items-center gap-4">
                    <Label htmlFor="framework" className="text-left col-span-2">
                      ULP
                    </Label>
                    <Combobox
                      options={up3}
                      placeholder="Pilih UP3"
                      onSelect={handleUP3Select}
                      className='w-[200px]'
                    />
                  </div>

                  <div className="grid grid-cols-5 items-center gap-4">
                    <Label htmlFor="framework" className="text-left col-span-2">
                      Vendor
                    </Label>
                    <Combobox
                      options={up3}
                      placeholder="Pilih Vendor"
                      onSelect={handleUP3Select}
                      className='w-[200px]'
                    />
                  </div>
                </SheetDemo>
              </div>
            </div>
            <div className="mt-5">
              <DataTable
                data={data}
                columns={columns}/>
              
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
