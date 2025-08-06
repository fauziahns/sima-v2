
import { ProfileDropdown } from '@/components/ui/profile-dropdown'
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Separator } from '@radix-ui/react-separator';
import { useState } from "react";

const daerahOptions = [
  { id: 1, kota: "Balikpapan", cabang: "Tanah Grogot" },
  { id: 2, kota: "Samarinda", cabang: "Sungai Kunjang" },
  { id: 3, kota: "Bontang", cabang: "Lok Tuan" },
];

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectedDaerah, setSelectedDaerah] = useState(daerahOptions[0]);
  const [search, setSearch] = useState("");

  const filteredDaerah = daerahOptions.filter((item) =>
    `${item.kota} ${item.cabang}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <header className="flex mt-3 mx-3 flex-wrap h-auto min-h-16 shrink-0 items-center justify-between px-4 py-2 gap-4 md:gap-2 transition-all ease-linear">
        <div className="flex items-center gap-2 relative">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-2 h-4" />
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            <img src="src/assets/avatar.png" alt="avatar" className="w-10 h-10 rounded-full shadow-sm" />
            <div className="text-xs items-start UP3">
              <p className="font-semibold text-black">{selectedDaerah.kota}</p>
              <p className="text-gray-600">{selectedDaerah.cabang}</p>
            </div>
          </div>

          {openDropdown && (
            <div className="absolute top-16 left-0 z-50 bg-white border shadow-md rounded-md w-64 p-3">
              <input
                type="text"
                placeholder="Cari daerah..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-3 py-2 border rounded-md mb-2"
              />
              <ul className="max-h-48 overflow-y-auto text-sm">
                {filteredDaerah.map((item) => (
                  <li
                    key={item.id}
                    className="p-2 hover:bg-gray-100 cursor-pointer rounded-md"
                    onClick={() => {
                      setSelectedDaerah(item);
                      setOpenDropdown(false);
                      setSearch("");
                    }}
                  >
                  </li>
                ))}
                {filteredDaerah.length === 0 && (
                  <li className="text-gray-400 italic px-2 py-1">Tidak ditemukan</li>
                )}
              </ul>
            </div>
          )}
        </div>

        <ProfileDropdown />
      </header>
    </div>
  );
}

