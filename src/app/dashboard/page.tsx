'use client';

import { AppSidebar } from '@/components/app-sidebar';
import CardArcgis from '@/components/card-arcgis';
import CardPelanggan from '@/components/card-pelanggan';
import CardRekam from '@/components/card-rekam';
import CardSurvey from '@/components/card-survey';
import { ChartPie } from '@/components/chart-pie';
import { DataTable } from '@/components/ui/data-table';
import { SidebarInset, SidebarProvider,  } from '@/components/ui/sidebar';
import { motion } from 'framer-motion';
import Header from './header';

export default function Page() {
  return (
    <div className="bg-gradient-to-b from-[#FCFCFC] to-[#D9E3EA]">
      <SidebarProvider className="font-poppins">
        <AppSidebar className="w-[200px]" />
        <SidebarInset className="bg-gradient-to-b from-[#FCFCFC] to-[#D9E3EA] min-h-screen w-full px-6">
          {/* Header */}
        <Header/>
          {/* Konten Utama */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-4"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* Kiri */}
            <motion.div
              className="space-y-5 scrollbar-hide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <CardSurvey />
              <ChartPie />
            </motion.div>

            {/* Kanan */}
            <motion.div
              className="lg:col-span-2 space-y-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <div className="space-y-4">
                <CardPelanggan />
                <CardArcgis />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Tabel Peraihan Surveyor */}
                <motion.div
                  className="bg-white border border-[#E5E5E5] shadow rounded-2xl p-4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  <p className="mb-3 font-semibold text-center text-lg">Peraihan Surveyor</p>
                  <div className="overflow-auto h-80 scrollbar-hide">
                    <DataTable />
                  </div>
                </motion.div>

                {/* Card Rekam */}
                <motion.div
                  className="bg-white border border-[#E5E5E5] shadow rounded-2xl p-4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                >
                  <p className="mb-3 font-semibold text-center text-lg">Rekam Sinkron Pelanggan</p>
                  <div className="overflow-auto h-80 space-y-2 scrollbar-hide">
                    <CardRekam nama="Alendio Bayu Pratama" tanggal="15 Jan 2025" pelanggan="280" gardu="GD CLO" />
                    <CardRekam nama="Fadillah" tanggal="23 Jan 2025" pelanggan="28" gardu="GD CLO" />
                    <CardRekam nama="Alendio Bayu Pratama" tanggal="15 Jan 2025" pelanggan="280" gardu="GD CLO" />
                    <CardRekam nama="Alendio Bayu Pratama" tanggal="15 Jan 2025" pelanggan="280" gardu="GD CLO" />
                    <CardRekam nama="Alendio Bayu Pratama" tanggal="15 Jan 2025" pelanggan="280" gardu="GD CLO" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
