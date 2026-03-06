import FormAddService from "./form";

export default async function AddServicePage() { 
    return (
        <div className="w-full p-5">
            <h1 className="text-2xl font-bold mb-3">Tambah Layanan Baru</h1>
            <p className="text-slate-500">Isi form di bawah untuk menambahkan layanan baru</p>
            <FormAddService />
        </div>

    )
}