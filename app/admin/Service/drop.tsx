"use client"

import { getCookies } from "@/helper/cookies"
import { get } from "http"
import { useRouter } from "next/navigation"
import { toast, ToastContainer } from "react-toastify"

type Props = {
    id: number
}
export default function DropService(props: Props) {
    const router = useRouter()
    /** create function to handle delete service */
    async function deleteService() {
        try {
            if(!window.confirm(`Are you sure to remove this service`)){
                return
            }
            const url = `${process.env.NEXT_PUBLIC_BASE_URL}/services/${props.id}`
            const response = await fetch(
                url,
                {
                    method: "delete",
                    headers: {
                        "Authorization": `Bearer ${await getCookies(`token`)}`,
                        "app-key": process.env.NEXT_PUBLIC_APP_KEY || ""
                    }
                }
            )
            const responseData = await response.json()
            if (!response.ok) {
                toast.error(responseData?.message || "", { containerId: `toastDeleteService${props.id}` })
                return;
            }
            toast.success(responseData?.message || "", { containerId: `toastDeleteService${props.id}` })
            setTimeout(() => router.refresh(), 1000)
        } catch (error) {
            console.log(error);
        }

    }
    return (
        <div>
            <ToastContainer containerId={`toastDeleteService${props.id}`}></ToastContainer>
            <button
                type="button"
                onClick={() => deleteService()}
                className="px-3 py-1 text-sm rounded bg-red-500 text-white">
                Remove
                </button>
        </div>
    )


}