"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function DataDiri() {
  const [photo, setPhoto] = useState<string | null>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.div
      className="bg-white p-6 rounded-2xl shadow-lg mt-4 mb-10 w-full md:w-[900px] max-w-5xl mx-auto transition-all"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 ml-4">Data Diri</h2>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* Foto */}
        <div className="w-full md:w-1/3 flex flex-col items-center gap-3">
          <div className="w-60 h-60 bg-gray-100 overflow-hidden shadow-inner">
            {photo ? (
              <img src={photo} alt="Foto Profil" className="object-cover w-full h-full" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">Foto</div>
            )}
          </div>
          <Input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="w-full"
          />
        </div>

        {/* Form */}
        <div className="w-full md:w-2/3 space-y-4">
          <div>
            <Label htmlFor="nama" className="text-sm font-medium text-gray-700">Nama Lengkap</Label>
            <Input id="nama" placeholder="Masukkan nama lengkap" />
          </div>
          <div>
            <Label htmlFor="up3" className="text-sm font-medium text-gray-700">UP3</Label>
            <Input id="up3" placeholder="Masukkan UP3" />
          </div>
          <div>
            <Label htmlFor="ulp" className="text-sm font-medium text-gray-700">ULP</Label>
            <Input id="ulp" placeholder="Masukkan ULP" />
          </div>

          <Button className="mt-4 w-full md:w-auto">Simpan</Button>
        </div>
      </div>
    </motion.div>
  );
}
