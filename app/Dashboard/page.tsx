import { Droplets, Users, AlertCircle, TrendingUp, DollarSign, Waves } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Monitoring Dashboard</h2>
          <p className="text-slate-500 font-medium">Sistem Informasi Distribusi & Administrasi Air PDAM</p>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Status Server</p>
          <div className="flex items-center gap-2 text-emerald-500 font-bold">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> Online
          </div>
        </div>
      </div>
      
      {/* Row of Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Users />} label="Total Pelanggan" value="1.284" color="blue" trend="+3% MoM" />
        <StatCard icon={<Waves />} label="Distribusi Air" value="8.420 m³" color="sky" trend="Stabil" />
        <StatCard icon={<DollarSign />} label="Pendapatan Bln Ini" value="Rp 84.5M" color="emerald" trend="+5.2%" />
        <StatCard icon={<AlertCircle />} label="Kebocoran/Kendala" value="3 Titik" color="orange" trend="Perlu Cek" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Placeholder Grafik Distribusi */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col min-h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800">Grafik Konsumsi Air (m³)</h3>
            <select className="text-xs border rounded-lg p-1 bg-slate-50 outline-none">
              <option>7 Hari Terakhir</option>
              <option>30 Hari Terakhir</option>
            </select>
          </div>
          <div className="flex-1 w-full bg-slate-50 rounded-2xl border border-dashed border-slate-200 flex items-center justify-center text-slate-400">
            <TrendingUp size={48} className="opacity-10 mr-4" />
            <p className="text-sm italic font-medium">Visualisasi grafik pemakaian air pelanggan sedang disiapkan...</p>
          </div>
        </div>

        {/* Sidebar Aktivitas Terakhir */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
             Aktivitas Terbaru
          </h3>
          <div className="space-y-5">
            {[
              { id: "102", name: "Budi Santoso", type: "Pembayaran", time: "2 menit lalu" },
              { id: "103", name: "Siti Aminah", type: "Pasang Baru", time: "1 jam lalu" },
              { id: "104", name: "Warung Berkah", type: "Pembayaran", time: "3 jam lalu" },
              { id: "105", name: "PT. Maju Jaya", type: "Update Meter", time: "Kemarin" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 border-b border-slate-50 pb-4 last:border-0">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs">
                  {item.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800">{item.name}</p>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">{item.type} • {item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color, trend }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600",
    sky: "bg-sky-50 text-sky-600",
    emerald: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600",
  };
  return (
    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-200 transition-all cursor-default">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{label}</p>
          <p className="text-2xl font-black mt-1 text-slate-800">{value}</p>
        </div>
        <div className={`p-2 rounded-xl ${colors[color]}`}>{icon}</div>
      </div>
      <p className="mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-tighter italic">{trend}</p>
    </div>
  );
}