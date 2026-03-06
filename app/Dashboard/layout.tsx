"use client";

import React, { useState } from "react";
import { 
  Home, 
  LogOut, 
  Settings, 
  LayoutDashboard, 
  Droplets, 
  Users, 
  Menu, 
  X, 
  FileText,
  Activity
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Overlay Mobile */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 z-40 md:hidden backdrop-blur-sm" onClick={toggleSidebar} />
      )}

      {/* SIDEBAR */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[#0f172a] border-r border-slate-800 
        transition-transform duration-300 md:translate-x-0 md:static md:flex md:flex-col
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="p-6 flex justify-between items-center border-b border-slate-800/50">
          <div className="flex items-center gap-2 text-blue-400">
            <Droplets size={28} fill="currentColor" />
            <span className="text-xl font-black text-white tracking-tighter italic">PDAM ATHA</span>
          </div>
          <button className="md:hidden text-slate-400" onClick={toggleSidebar}><X size={24} /></button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Main Menu</p>
          
          <Link href="/admin/Dashboard"><NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={pathname === "/admin/Dashboard"} /></Link>
          <Link href="/admin/customer"><NavItem icon={<Users size={20} />} label="Customer  " active={pathname?.includes("/customer")} /></Link>
          <Link href="/admin/Service"><NavItem icon={<Settings size={20} />} label="Service" active={pathname?.includes("/Service")} /></Link>
          
          <div className="pt-4">
             <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Laporan</p>
             <NavItem icon={<FileText size={20} />} label="Tagihan Air" />
             <NavItem icon={<Activity size={20} />} label="Log Distribusi" />
          </div>
        </nav>

        <div className="p-4 bg-slate-900/50 border-t border-slate-800">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">AD</div>
            <div className="flex flex-col"><span className="text-xs font-bold text-white">Admin Atha</span><span className="text-[10px] text-slate-500">Operator Pusat</span></div>
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <button className="md:hidden text-slate-600" onClick={toggleSidebar}><Menu size={24} /></button>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Home size={16} /> / <span className="text-slate-800 font-medium capitalize">{pathname?.split('/').pop()}</span>
          </div>
          <Link href="/login" className="text-red-500 hover:text-red-600 flex items-center gap-2 font-bold text-sm">
            <LogOut size={18} /> Keluar
          </Link>
        </header>

        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: any) {
  return (
    <div className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
      active ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100"
    }`}>
      {icon} <span className="font-semibold text-sm">{label}</span>
    </div>
  );
}