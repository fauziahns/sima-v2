import CardTotal from "./ui/card-total";

export default function CardSurvey() {
  return (
    <div className="bg-slate-50 border rounded-lg p-4 text-left">
        <div className="flex items-center">
        <img src="src\assets\hello.png" alt="" />
        <div className="">
            <p className="font-light text-[#383737] text-sm">Selamat Datang,</p>
            <p className="font-semibold text-lg">Superadmin!</p>
        </div>
        </div>
        <p className="text-sm mt-5 font-semibold mb-3">Data Survey</p>
        <div className="grid grid-cols-2 gap-3">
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
            <CardTotal
            total="570"
            description="Gardu"/>
        </div>
  </div>
  )
}
