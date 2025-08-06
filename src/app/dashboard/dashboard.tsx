import { AppSidebar } from "@/components/app-sidebar"
import { ChartPie } from "@/components/chart-pie"
import { Button } from "@/components/ui/button"
import CardTotal from "@/components/ui/card-total"
import { DataTable } from "@/components/ui/data-table"
import { Input } from "@/components/ui/input"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import Header from "./header"

export default function Dashboard() {
  return (
    <SidebarProvider className="font-poppins">
      <AppSidebar className="w-[200px]" />
      <SidebarInset className="bg-gradient-to-b from-[#FCFCFC] to-[#D9E3EA]">
    <Header/>
        <div className="grid grid-cols-2 gap-4">
          <div className=" ml-4">
            <div className="bg-slate-50 border rounded-lg p-4">
            <div className="flex items-center">
            <img src="src\assets\hello.png" alt="" />
            <div className="">
                <p className="font-light text-[#383737] text-sm">Selamat Datang,</p>
                <p className="font-semibold text-lg">Superadmin!</p>
            </div>
            </div>
            <p className="text-sm mt-5 font-semibold mb-3">Data Survey Seluruh Jakarta</p>
                <div className="grid grid-cols-3 gap-3">
                    <CardTotal
                    total="128.000"
                    textColor="text-green-500"
                    description="Target Pelanggan"/>
                    <CardTotal
                    total="110.000"
                    description="Realisasi Pelanggan"/>
                    <CardTotal
                    total="14.120"
                    description="Tiang"/>
                </div>
            </div>
            <div className=" my-5">
              <ChartPie/>
            </div>
            <div className="bg-white border border-[#E5E5E5] shadow-sm rounded-lg p-4">
                  <p className="mb-3 font-semibold text-center">Peraihan Surveyor</p>
                    <div className="overflow-auto h-80">
                      <DataTable/>
                    </div>
                </div>
          </div>
          <div className="grid grid-rows- mr-3">
            <div className="bg-slate-50 border rounded-lg p-4">
                <p className="text-sm font-semibold">Data Survey Pondok Kopi</p>
                <div className="flex mt-3">
                    <Input className="rounded-full"/>
                    <Button className="ml-2 bg-[#133863] hover:bg-white hover:text-black hover:border text-white rounded-full">Ubah UP3</Button>
                </div>
                <div className="grid grid-cols-3 gap-3 mt-3">
                    <CardTotal
                    total="128.000"
                    textColor="text-green-500"
                    description="Target Pelanggan"/>
                    <CardTotal
                    total="110"
                    description="Tiang"/>
                    <CardTotal
                    total="560"
                    description="Gardu"/>
                </div>
                <div className="grid grid-cols-3 gap-3 mt-3">
                    <CardTotal
                    total="815,81 Kms"
                    description="JTR"/>
                </div>
            </div>
            <div className="bg-white border border-[#E5E5E5] mt-4 shadow-sm rounded-lg p-4">
                  <p className="mb-3 font-semibold text-center">Peraihan Surveyor</p>
                    <div className="overflow-auto h-80">
                      <DataTable/>
                    </div>
            </div>
            <div className="bg-white border mt-4 border-[#E5E5E5] shadow-sm rounded-lg p-4">
                  <p className="mb-3 font-semibold text-center">Peraihan Surveyor</p>
                    <div className="overflow-auto h-80">
                      <DataTable/>
                    </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
