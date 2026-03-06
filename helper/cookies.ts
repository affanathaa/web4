"use server" // menandakan bahwa function di file ini dijalankan di sisi server
import { cookies } from "next/headers"

export async function storeCookies(key: string, value: string) {
    (await cookies()).set(key, value, {
        httpOnly: true,
        sameSite: `strict`,
        maxAge: 60 * 60 * 24

    })   
}
export async function getCookies(ley: string){
    return (await cookies()).get(ley)?.value || ""
}
export async function deleteCookies(key: string){
    (await cookies()).delete(key)
}