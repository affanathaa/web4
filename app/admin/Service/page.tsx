import { getCookies } from "@/helper/cookies";
import CardService from "./card-service";
import Link from "next/link"
import Searching from "@/components/Search";


export interface ServiceResponse {
  success: boolean;
  message: string;
  data: ServiceType[];
  count: number;
}

export interface ServiceType {
  id: number;
  name: string;
  min_usage: number;
  max_usage: number;
  price: number;
  owner_token: string;
  createdAt: string;
  updatedAt: string;
}
type props ={
  searchParams: Promise<{
    search?: string
  }>
}

async function getService(params: { search?: string }): Promise<ServiceResponse> {
  try {

    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/services?search=${params.search}`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "app-key": process.env.NEXT_PUBLIC_APP_KEY || "",
        Authorization: `Bearer ${await getCookies(`token`)}`,
      },
      cache: "no-store",
    });
    // convert response to json
    const responseData: ServiceResponse = await response.json();
    if (!response.ok) {
      return {
        success: false,
        message: responseData.message,
        data: [],
        count: 0,
      };
    }
    return responseData;
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: "Failed to fetch service data",
      data: [],
      count: 0,
    };
  }
}

type PageProp = {
  searchParams: Promise<{
    search?: string
  }>
}
export default async function AdminServicePage(props: PageProp) {
  const searchParams = await props.searchParams
  const {search = ""} = searchParams;
  const { success, message, data, count } = await getService({ search });

  if (!success) {
    return <div className="w-full p-5">Sorry, {message}</div>;
  }

  return (
  <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-sky-50 px-5 py-10">
    <div className="max-w-7xl mx-auto space-y-10">

      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left: Title */}
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            Service Data
          </h1>
          <p className="mt-2 text-slate-500 max-w-xl">
            Daftar layanan dan tarif PDAM berdasarkan pemakaian air pelanggan
          </p>
        </div>

       {/* Right: Actions */}
<div className="flex items-center gap-3">
  <Link
    href="/admin/Service/add"
    className="
      inline-flex items-center gap-2
      rounded-xl bg-sky-600
      px-4 py-2
      text-white font-medium
      shadow
      transition-all
      hover:bg-sky-700 hover:-translate-y-0.5
    "
  >
    + Add Service
  </Link>
  <Searching search={search} />

  <Link
    href="./../Dashboard"
    className="
      inline-flex items-center gap-2
      rounded-xl border border-slate-300
      bg-white px-4 py-2
      text-slate-700 font-medium
      shadow-sm
      transition-all
      hover:bg-slate-50 hover:border-slate-400
      hover:-translate-y-0.5 hover:shadow
    "
  >
    ← Back to Dashboard
  </Link>
</div>

      </div>

      {/* Divider */}
      <div className="h-px w-full bg-slate-200" />

      {/* Content */}
      {
        count === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            There are no data to display
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map(service => (
              <CardService
                key={`keyService-${service.id}`}
                service={service}
              />
            ))}
          </div>
        )
      }
    </div>
  </div>
)
}