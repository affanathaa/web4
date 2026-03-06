"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast, ToastContainer } from "react-toastify";
import Link from "next/link";
import { UserPlus, ArrowLeft, Save, MapPin, Phone, Hash, User, Info } from "lucide-react";
import { getCookies } from "@/helper/cookies";

export default function AddCustomerPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [formData, setFormData] = useState({
    name: "",
    customer_number: "",
    phone_number: "",
    address: "",
    category: "Rumah Tangga",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        const token = await getCookies("token");
        const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/customers`, {
          method: "POST",
          body: JSON.stringify(formData),
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "app-key": process.env.NEXT_PUBLIC_APP_KEY || "",
          },
        });

        if (!response.ok) throw new Error("Gagal mendaftarkan pelanggan");

        toast.success("Pelanggan Berhasil Didaftarkan!");
        setTimeout(() => {
          router.push("/admin/customer");
          router.refresh();
        }, 1500);
      } catch (error: any) {
        toast.error(error.message);
      }
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f0f4f8] p-6 font-sans">
      <ToastContainer />
      
      {/* Container Utama berbentuk Card seperti di gambar */}
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-blue-50">
        
        {/* Header Biru dengan Gradient (Persis Gambar 3) */}
        <div className="bg-gradient-to-r from-[#1e69ff] to-[#00a3ff] p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <UserPlus className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white">Tambah Data Pelanggan</h2>
            </div>
            <p className="text-blue-100 text-sm opacity-90">Input identitas pelanggan baru sistem PDAM</p>
          </div>
          {/* Efek gelembung air transparan di background header */}
          <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        {/* Form Isi Data */}
        <form onSubmit={handleSave} className="p-8 space-y-6 bg-white">
          
          {/* Group: Identitas Utama */}
          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-bold text-slate-700 flex items-center gap-2">
                Nama Lengkap Pelanggan
              </label>
              <input required type="text" id="name" placeholder="E.g. Budi Santoso" value={formData.name} onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl p-3.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="customer_number" className="text-sm font-bold text-slate-700">No. Meter / ID</label>
                <input required type="text" id="customer_number" placeholder="100293" value={formData.customer_number} onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl p-3.5 bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="phone_number" className="text-sm font-bold text-slate-700">No. Telepon</label>
                <input required type="tel" id="phone_number" placeholder="0812..." value={formData.phone_number} onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl p-3.5 bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </div>
            </div>
          </div>

          {/* Group: Kategori & Lokasi */}
          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="category" className="text-sm font-bold text-slate-700">Golongan Tarif</label>
              <select id="category" value={formData.category} onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl p-3.5 bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer">
                <option value="Rumah Tangga">Rumah Tangga (R1)</option>
                <option value="Niaga">Niaga (N1)</option>
                <option value="Industri">Industri (I1)</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="address" className="text-sm font-bold text-slate-700 flex items-center gap-2">
                Alamat Pemasangan
              </label>
              <textarea required id="address" rows={2} placeholder="Masukkan alamat lengkap..." value={formData.address} onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl p-3.5 bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" />
            </div>
          </div>

          {/* Info Box (Persis Gambar 3) */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl flex gap-3">
             <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
             <p className="text-xs text-blue-800 leading-relaxed font-medium">
               Pastikan nomor meter dan golongan tarif sudah sesuai dengan fisik meteran yang terpasang di lokasi pelanggan.
             </p>
          </div>

          {/* Tombol Simpan (Desain Tombol di Gambar 3) */}
          <div className="pt-4 space-y-3">
            <button type="submit" disabled={isPending}
              className="w-full py-4 rounded-xl font-bold text-white bg-[#1e69ff] hover:bg-blue-700 shadow-xl shadow-blue-200 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50">
              <Save className="w-5 h-5" />
              {isPending ? "Sedang Menyimpan..." : "Simpan Data Pelanggan"}
            </button>

            <Link href="/admin/customer" className="w-full py-2 text-slate-500 hover:text-blue-600 font-semibold flex items-center justify-center gap-2 transition-all">
              <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}