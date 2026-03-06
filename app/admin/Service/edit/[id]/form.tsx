"use client";

import { getCookies } from "@/helper/cookies";
import { useRouter } from "next/navigation"; // Disarankan menggunakan 'next/navigation' untuk App Router
import { FormEvent, useState, useTransition } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Service } from "./page";

type Props = {
  service: Service;
};

export default function FormEditService({ service }: Props) {
  const [name, setName] = useState<string>(service.name);
  const [min_usage, setMinUsage] = useState<number>(service.min_usage);
  const [max_usage, setMaxUsage] = useState<number>(service.max_usage);
  const [price, setPrice] = useState<number>(service.price);

  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    
    startTransition(async () => {
      try {
        const url = `${process.env.NEXT_PUBLIC_BASE_URL}/services/${service.id}`;
        const requestData = { name, min_usage, max_usage, price };
        
        const response = await fetch(url, {
          method: "PATCH",
          body: JSON.stringify(requestData),
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${await getCookies(`token`)}`,
            "app-key": process.env.NEXT_PUBLIC_APP_KEY || "",
          },
        });

        const responData = await response.json();

        if (!response.ok) {
          toast.warning(responData?.message || "Gagal memperbarui data", { containerId: `toastAddService` });
          return;
        }

        toast.success("Data layanan berhasil diperbarui!", { containerId: `toastAddService` });

        // Gunakan setTimeout agar user sempat melihat pesan sukses
        setTimeout(() => {
          router.push(`/admin/Service`);
          router.refresh(); // Memastikan data di halaman list terupdate
        }, 1500);
        
      } catch (error) {
        console.error(error);
        toast.error(`Terjadi kesalahan sistem`, { containerId: `toastAddService` });
      }
    });
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">Edit Kategori Layanan PDAM</h2>
        <p className="text-sm text-slate-500">Sesuaikan tarif dan batasan penggunaan air per kategori.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <ToastContainer containerId={`toastAddService`} position="top-right" autoClose={3000} />
        
        {/* Nama Layanan */}
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm font-medium text-slate-700">Nama Layanan / Golongan</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Rumah Tangga A1"
            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Minimal Penggunaan */}
          <div className="flex flex-col gap-1">
            <label htmlFor="min_usage" className="text-sm font-medium text-slate-700">Min. Penggunaan</label>
            <input
              type="number"
              id="min_usage"
              value={min_usage}
              onChange={(e) => setMinUsage(Number(e.target.value))}
              className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-sky-500 outline-none"
              required
            />
          </div>

          {/* Maksimal Penggunaan */}
          <div className="flex flex-col gap-1">
            <label htmlFor="max_usage" className="text-sm font-medium text-slate-700">Max. Penggunaan</label>
            <input
              type="number"
              id="max_usage"
              value={max_usage}
              onChange={(e) => setMaxUsage(Number(e.target.value))}
              className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-sky-500 outline-none"
              required
            />
          </div>
        </div>

        {/* Harga */}
        <div className="flex flex-col gap-1">
          <label htmlFor="price" className="text-sm font-medium text-slate-700">Tarif per m³ (IDR)</label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-slate-400 font-medium">Rp</span>
            <input
              type="number"
              id="price"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full border border-slate-300 rounded-lg p-2.5 pl-10 focus:ring-2 focus:ring-sky-500 outline-none"
              required
            />
          </div>
        </div>

        <div className="pt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 bg-slate-100 text-slate-600 px-4 py-2.5 rounded-lg font-semibold hover:bg-slate-200 transition-colors"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isPending}
            className={`flex-[2] bg-sky-600 text-white px-4 py-2.5 rounded-lg font-semibold shadow-lg shadow-sky-200 hover:bg-sky-700 transition-all ${isPending ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {isPending ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </div>
      </form>
    </div>
  );
}