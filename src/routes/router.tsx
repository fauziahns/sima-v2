import Page from '@/app/dashboard/page';
import MasterAkun from '@/app/master-data/master-akun';
import MasterGardu from '@/app/master-data/master-gardu';
import MasterKWH from '@/app/master-data/master-kwh';
import MasterMCB from '@/app/master-data/master-mcb';
import { EditMenu } from '@/app/master-data/master-menu/edit-menu';
import MasterMenu from '@/app/master-data/master-menu/master-menu';
import MasterRole from '@/app/master-data/master-role';
import MasterSubMenu from '@/app/master-data/master-submenu';
import MasterULP from '@/app/master-data/master-ulp';
import MasterUP3 from '@/app/master-data/master-up3';
import MasterVendor from '@/app/master-data/master-vendor';
import DownloadFoto from '@/app/menu-koordinator/download-foto';
import Jadwal from '@/app/menu-koordinator/jadwal';
import MenuValidasiGardu from '@/app/menu-koordinator/validas-gardu';
import Pelanggan from '@/app/rekapitulasi/rekap-pelanggan/pelanggan';
import RekapAdmin from '@/app/rekapitulasi/rekap-admin';
import RekapGardu from '@/app/rekapitulasi/rekap-gardu';
import RekapTiang from '@/app/rekapitulasi/rekap-tiang';
import RekapSR from '@/app/rekapitulasi/sr';
import RekapSUTR from '@/app/rekapitulasi/sutr';
import UpdateKelengkapan from '@/app/update-kelengkapan/update-kelengkapan';
import ValidasiGardu from '@/app/validasi/validasi-gardu';
import ValidasiPelanggan from '@/app/validasi/validasi-pelanggan';
import DetailPelanggan from '@/app/rekapitulasi/rekap-pelanggan/detail-pelanggan';
import { Route, Routes } from 'react-router-dom';
import Profile from '@/app/Profile/profile';
import Login from '@/components/login-form';
import DataDuplikat from '@/app/menu-koordinator/data-duplikat';


const Router = () => {
  return(
      <Routes>
        <Route path='/' element={<Page/>}/>
        <Route path='/menuValidasiGardu' element={<MenuValidasiGardu/>}/>
        <Route path='/downloadFoto' element={<DownloadFoto/>}/>
        <Route path='/jadwal' element={<Jadwal/>}/>
        <Route path='/validasiPelanggan' element={<ValidasiPelanggan/>}/>
        <Route path='/validasiGardu' element={<ValidasiGardu/>}/>
        <Route path='/rekapAdmin' element={<RekapAdmin/>}/>
        <Route path='/rekapSUTR' element={<RekapSUTR/>}/>
        <Route path='/rekapSR' element={<RekapSR/>}/>
        <Route path='/rekapRasio' element={<RekapSR/>}/>
        <Route path='/rekapGardu' element={<RekapGardu/>}/>
        <Route path='/rekapTiang' element={<RekapTiang/>}/>
        <Route path='/detailPelanggan' element={<DetailPelanggan/>}/>
        <Route path='/rekapPelanggan' element={<Pelanggan/>}/>
        <Route path='/masterAkun' element={<MasterAkun/>}/>
        <Route path='/masterMCB' element={<MasterMCB/>}/>
        <Route path='/masterKWH' element={<MasterKWH/>}/>
        <Route path='/masterGardu' element={<MasterGardu/>}/>
        <Route path='/masterUP3' element={<MasterUP3/>}/>
        <Route path='/masterULP' element={<MasterULP/>}/>
        <Route path='/masterVendor' element={<MasterVendor/>}/>
        <Route path='/masterRole' element={<MasterRole/>}/>
        <Route path='/masterSubMenu' element={<MasterSubMenu/>}/>
        <Route path='/detail/:id' element={<EditMenu/>}/>
        <Route path='/masterMenu' element={<MasterMenu/>}/>
        <Route path='/updateKelengkapan' element={<UpdateKelengkapan/>}/>
        <Route path='/updateKelengkapan' element={<UpdateKelengkapan/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/dataDuplikat' element={<DataDuplikat/>}/>
      </Routes>
  )
}

export default Router