import { getCookies } from "@/helper/cookies"

export interface AdminProfile {
    success: boolean
    message: string
    data: Admin
}

export interface Admin {
    id: number
    user_id: number
    name: string
    phone: string
    owner_token: string
    createdAt: string
    updatedAt: string
    user: User
}

export interface User {
    id: number
    username: string
    password: string
    role: string
    owner_token: string
    createdAt: string
    updatedAt: string
}
/**functiom ini dipakai untuk mendapatkan data profile admin dari beckend */
async function getAdminProfile()
    : Promise<Admin | null> {
    try {
        const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admins/me`;
        const response = await fetch(
            url,
            {
                method: `GET`,
                headers: {
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer ${await getCookies(`token`)}`,
                }
            }
        )
        // ambil data dari response
        const responseData: AdminProfile = await response.json();
        if (!response.ok) {
            console.log(responseData?.message);
            return null
        }

        return responseData.data
    } catch (error) {
        console.log(error);
        return null;
    }
}

export default async function AdminProfilePage() {
    const adminData = await getAdminProfile()
    if (adminData == null) {
        return (
            <div className="w-full p-5">
                sorry, admin data does not exists
            </div>
        )
    }
    return (
        <div className="w-full p-5">
            <div className="w-full p-5 bg-sky-50 rounded">
                <h1 className="font-bold text-sky-400 text-xl">
                    Admin Profile
                </h1>
                <table>
                    <tbody>
                        <tr>
                            <td className="p-2">Name</td>
                            <td className="p-2">{adminData.name}</td>
                        </tr>
                        <tr>
                            <td className="p-2">Username</td>
                            <td className="p-2">{adminData.user.username}</td>
                        </tr>
                        <tr>
                            <td className="p-2">Phone</td>
                            <td className="p-2">{adminData.phone}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}