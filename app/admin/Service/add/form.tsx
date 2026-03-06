"use client";

import { getCookies } from "@/helper/cookies";
import { useRouter } from "next/navigation";
import { FormEvent, useState, useTransition } from "react";
import { toast, ToastContainer } from "react-toastify";
import Link from "next/link";
import { Droplets, ArrowLeft, Save, Info } from "lucide-react"; // Menggunakan lucide-react untuk icon

interface ServicePayload {
  name: string;
  min_usage: number;
  max_usage: number;
  price: number;
}

export default function FormAddServicePDAM() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [formData, setFormData] = useState<ServicePayload>({
    name: "",
    min_usage: 0,
    max_usage: 0,
    price: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === "number" ? Number(value) : value,
    }));
  };

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        const token = await getCookies("token");
        const url = `${process.env.NEXT_PUBLIC_BASE_URL}/services`;

        const response = await fetch(url, {
          method: "POST",
          body: JSON.stringify(formData),
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "app-key": process.env.NEXT_PUBLIC_APP_KEY || "",
          },
        });

        const responseData = await response.json();

        if (!response.ok) {
          throw new Error(responseData?.message || "Gagal menyimpan data");
        }

        toast.success("Kategori tarif berhasil ditambahkan", {
          containerId: "toastAddService",
        });

        setTimeout(() => {
          router.push("/admin/Service");
          router.refresh();
        }, 1500);

      } catch (error: any) {
        toast.error(error.message, { containerId: "toastAddService" });
      }
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f0f4f8] p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-blue-100">
        
        {/* Header dengan Gradien Biru PDAM */}
        <div className="bg-gradient-to-r from-blue-700 to-sky-500 p-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Droplets className="w-8 h-8 text-blue-200" />
            <h2 className="text-2xl font-bold tracking-tight">Tambah Kategori Tarif PDAM</h2>
          </div>
          <p className="text-blue-100 text-sm opacity-90">Sistem Manajemen Distribusi & Administrasi Air Bersih</p>
        </div>

        <form onSubmit={handleSave} className="p-8 space-y-6">
          <ToastContainer containerId="toastAddService" />
          
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              Nama Golongan / Layanan
            </label>
            <input
              required
              type="text"
              id="name"
              placeholder="Contoh: Rumah Tangga A1, Industri Kecil"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl p-3.5 bg-gray-50 focus:bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="min_usage" className="text-sm font-semibold text-gray-700">
                Batas Min 
              </label>
              <input
                required
                type="number"
                id="min_usage"
                value={formData.min_usage}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl p-3.5 bg-gray-50 focus:bg-white outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="max_usage" className="text-sm font-semibold text-gray-700">
                Batas Max 
              </label>
              <input
                required
                type="number"
                id="max_usage"
                value={formData.max_usage}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl p-3.5 bg-gray-50 focus:bg-white outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="price" className="text-sm font-semibold text-gray-700">
              Harga per Meter Kubik (IDR)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">Rp</span>
              <input
                required
                type="number"
                id="price"
                placeholder="0"
                value={formData.price}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl p-3.5 pl-12 bg-gray-50 focus:bg-white outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg flex gap-3">
             <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
             <p className="text-xs text-blue-800 leading-relaxed">
               Pastikan input harga dan batas pemakaian sesuai dengan SK Direksi PDAM yang berlaku untuk periode penagihan ini.
             </p>
          </div>

          <div className="pt-4 space-y-3">
            <button 
              type="submit"
              disabled={isPending}
              className="w-full py-4 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              {isPending ? (
                "⏳ Memproses Data..."
              ) : (
                <>
                  <Save className="w-5 h-5" /> Simpan Data Layanan
                </>
              )}
            </button>

            <Link 
              href="/Dashboard" 
              className="w-full py-3 rounded-xl font-medium text-gray-500 hover:text-blue-600 hover:bg-blue-50 flex items-center justify-center gap-2 transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Dashboard
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}