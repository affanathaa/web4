// 1. Import yang diperlukan
import { getCookies } from "@/helper/cookies";
import Link from "next/link";
import { Users, UserPlus, ArrowLeft, Droplets, MapPin, Search } from "lucide-react";

// Definisikan Interface
export interface CustomerType {
  id: number;
  name: string;
  customer_number: string;
  address: string;
  category: string;
  last_meter_reading: number;
  owner_token: string;
  createdAt: string;
  updatedAt: string;
}

interface CustomerResponse {
  success: boolean;
  message: string;
  data: CustomerType[];
  count: number;
}

// Fungsi Fetch Data (Server-side)
async function getCustomers(): Promise<CustomerResponse> {
  try {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/customers`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "app-key": process.env.NEXT_PUBLIC_APP_KEY || "",
        // Di Server Component, pemanggilan cookie harus diawait jika helpermu async
        Authorization: `Bearer ${await getCookies("token")}`,
      },
      cache: "no-store", // Agar data selalu fresh (tidak dicache)
    });

    const responseData: CustomerResponse = await response.json();
    
    if (!response.ok) {
      return { success: false, message: responseData.message || "Gagal fetch", data: [], count: 0 };
    }
    return responseData;
  } catch (error) {
    return { success: false, message: "Koneksi ke server gagal", data: [], count: 0 };
  }
}

// 2. Sekarang "async" di sini legal karena ini adalah Server Component
export default async function CustomerPage() {
  const { success, message, data, count } = await getCustomers();

  if (!success) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 p-5 text-center">
        <div className="max-w-md p-8 bg-white rounded-2xl shadow-sm border border-red-100">
          <p className="text-red-600 font-bold mb-2">Error System</p>
          <p className="text-slate-500 text-sm">{message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] px-6 py-10">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-blue-600">
              <Users className="w-8 h-8" />
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold rounded-full uppercase tracking-widest">
                Internal PDAM System
              </span>
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              Data Pelanggan
            </h1>
            <p className="text-slate-500 text-sm">
              Total {count} pelanggan terdaftar dalam sistem distribusi air.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/customer/add"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 active:scale-95"
            >
              <UserPlus className="w-5 h-5" />
              Tambah Pelanggan
            </Link>

            <Link
              href="/Dashboard"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-slate-600 font-semibold shadow-sm transition-all hover:bg-slate-50"
            >
              <ArrowLeft className="w-5 h-5" />
              Kembali
            </Link>
          </div>
        </div>

        <div className="h-px w-full bg-slate-200" />

        {/* Data Grid */}
        {count === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-white p-20 text-center">
             <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
             <h3 className="text-lg font-semibold text-slate-800">Data Kosong</h3>
             <p className="text-slate-500">Belum ada pelanggan PDAM yang terdaftar.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((customer) => (
              <div 
                key={customer.id}
                className="group bg-white border border-slate-200 rounded-2xl p-6 shadow-sm transition-all hover:shadow-md"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold text-xl">
                    {customer.name.charAt(0)}
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-black text-slate-400 block uppercase">No. Meter</span>
                    <span className="text-sm font-mono font-bold text-slate-700">{customer.customer_number}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-bold text-slate-800 truncate">{customer.name}</h3>
                  <div className="flex items-center gap-1.5 text-slate-500 mt-1">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <p className="text-xs truncate">{customer.address}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-tighter">Kategori</span>
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                      {customer.category || "REGULER"}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-tighter">Penggunaan</span>
                    <div className="flex items-center justify-end gap-1 text-slate-800 font-bold">
                      <Droplets className="w-3 h-3 text-sky-500" />
                      <span>{customer.last_meter_reading} $m^3$</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}