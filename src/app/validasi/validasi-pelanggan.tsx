import { AppSidebar } from '@/components/app-sidebar';
import DialogDemo from '@/components/dialog';
import CardTotal from '@/components/ui/card-total';
import { Combobox } from '@/components/ui/combobox';
import { Label } from '@/components/ui/label';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { ColumnDef } from '@tanstack/react-table';
import { CheckCircle, Delete } from 'lucide-react';
import Header from '../dashboard/header';
import { DataTable } from '@/components/data-table';

export type ValidasiPelanggan = {
    objectid: string
    validasi?: string
    idpel: string
    kwh: string
    statusDil: string
    statusValidasi: string
    surveyor: string
    namaGardu: string
    tanggal: string
    urutanPelanggan: string
};

const data: ValidasiPelanggan[] = [
  {
    objectid: "1323",
    idpel: "DASN7621",
    kwh: "MCK2000",
    statusDil: "Tidak Dil",
    statusValidasi: "Valid",
    surveyor: "Eko Sutisan",
    namaGardu: "GDCLO3100",
    tanggal: "2025-01-10",
    urutanPelanggan: "256"
  },
];

const columns: ColumnDef<ValidasiPelanggan>[] = [
  {
    id: 'no',
    header: 'No',
    cell: ({ row }) => row.index + 1,
  },
  {
    accessorKey: 'validasi',
    header: 'Validasi',
    cell: ({ }) => {
      return (
        <div className="flex items-center gap-2">
          <button className="hover:bg-slate-200 hover:text-black bg-[#106A82] p-1 rounded-md text-white">
            <CheckCircle className="w-5 h-5" />
          </button>
          <button className="hover:bg-slate-200 hover:text-black bg-[#ca3030] p-1 rounded-md text-white">
            <Delete className="w-5 h-5" />
          </button>
        </div>
      );
    },
  },
  {
    accessorKey: 'idpel',
    header: 'ID Pelanggan',
    cell: ({ row }) => <div className="capitalize">{row.getValue('idpel')}</div>,
    enableSorting: true
  },
  {
    accessorKey: 'kwh',
    header: 'No KWH',
    cell: ({ row }) => <div className="capitalize">{row.getValue('kwh')}</div>,
    enableSorting: true
  },
  {
    accessorKey: 'statusDil',
    header: 'Status DIL',
    cell: ({ row }) => <div className="capitalize">{row.getValue('statusDil')}</div>,
    enableSorting: true
  },
  {
    accessorKey: 'statusValidasi',
    header: "Status Validasi",
    cell: ({ row }) => <div className="capitalize">{row.getValue('statusValidasi')}</div>,
    enableSorting: true
  },
  {
    accessorKey: 'tanggal',
    header: "Tanggal",
    cell: ({ row }) => <div className="capitalize">{row.getValue('tanggal')}</div>,
    enableSorting: true
  },
  {
    accessorKey: 'namaGardu',
    header: 'Nama Gardu',
    cell: ({ row }) => <div className="capitalize">{row.getValue('namaGardu')}</div>,
    enableSorting: true
  },
  {
    accessorKey: 'urutanPelanggan',
    header: 'Urutan Pelanggan',
    cell: ({ row }) => <div className="capitalize">{row.getValue('urutanPelanggan')}</div>,
    enableSorting: true
  },
];

export default function ValidasiPelanggan() {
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
      <AppSidebar className="w-[200px] " />
      <SidebarInset className="bg-gradient-to-b from-[#FCFCFC] to-[#D9E3EA]">
      <Header/>

        <div className="">
          <div className="flex gap-2 justify-center">
            <CardTotal total="345.200" description="Total Pelanggan" textColor="text-green-600" />
            <CardTotal total="345" description="Total Dil" />
            <CardTotal total="1.200" description="Total Data Tidak DIL" />
            <CardTotal total="589" description="Total Data Dikunci" />
            <CardTotal total="20.459" description="Total Data NIK" />
            <CardTotal total="12" textColor="text-red-600" description="Total Data Belum Lengkap" />
          </div>

          <div className="bg-white border border-[#E5E5E5] shadow-sm rounded-lg p-4 mx-5 my-5">
            <div className="flex justify-between items-center">
              <p className="font-semibold">Data Pelanggan</p>

              <div className="flex items-center">
                <DialogDemo
                  button='Ubah Status Dil'
                  title='Ubah Status Dil'
                  >
                  {(handleClose) => (
                    <><div className="grid grid-cols-5 items-center gap-4">
                      <Label htmlFor="framework" className="text-left col-span-2">
                        Tanggal
                      </Label>
                      <Combobox
                        options={up3}
                        placeholder="Pilih Tanggal"
                        onSelect={handleUP3Select} />
                    </div><div className="grid grid-cols-5 items-center gap-4">
                        <Label htmlFor="framework" className="text-left col-span-2">
                          Nama Surveyor
                        </Label>
                        <Combobox
                          options={up3}
                          placeholder="Pilih Surveyor"
                          onSelect={handleUP3Select} />
                      </div><div className="grid grid-cols-5 items-center gap-4">
                        <Label htmlFor="framework" className="text-left col-span-2">
                          Nama Gardu
                        </Label>
                        <Combobox
                          options={up3}
                          placeholder="Pilih Gardu"
                          onSelect={handleUP3Select} />
                      </div></>
                  )}
                </DialogDemo>

                <DialogDemo
                  button='Validasi Foto Per-Gardu'
                  title='Validasi Foto Per-Gardu'
                  >
                  {(handleClose) => (
                    <>                  
                      <div className="grid grid-cols-5 items-center gap-4">
                      <Label htmlFor="framework" className="text-left col-span-2">
                        Tanggal
                      </Label>
                      <Combobox
                        options={up3}
                        placeholder="Pilih Tanggal"
                        onSelect={handleUP3Select}
                      />
                    </div>

                    <div className="grid grid-cols-5 items-center gap-4">
                      <Label htmlFor="framework" className="text-left col-span-2">
                        Nama Surveyor
                      </Label>
                      <Combobox
                        options={up3}
                        placeholder="Pilih Surveyor"
                        onSelect={handleUP3Select}
                      />
                    </div>

                    <div className="grid grid-cols-5 items-center gap-4">
                      <Label htmlFor="framework" className="text-left col-span-2">
                        Nama Gardu
                      </Label>
                      <Combobox
                        options={up3}
                        placeholder="Pilih Gardu"
                        onSelect={handleUP3Select}
                      />
                    </div>
                  </>
                  )}
                </DialogDemo>
              </div>
            </div>
              <div className="mt-5 ">
                <DataTable columns={columns} data={data} />
              </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
