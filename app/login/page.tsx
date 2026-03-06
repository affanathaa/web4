"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { storeCookies } from "@/helper/cookies"; 

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    if (!username || !password) {
      toast.error("Username dan password wajib diisi", {
        containerId: "toastLogin",
      });
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/auth`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "App-Key": process.env.NEXT_PUBLIC_APP_KEY || "",
          },
          body: JSON.stringify({ username, password }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success !== true) {
        toast.error(data.message || "Username atau password salah", {
          containerId: "toastLogin",
        });
        return;
      }

      if (!data.token) {
        toast.error("Login gagal (token tidak valid)", {
          containerId: "toastLogin",
        });
        return;
      }

      // ✅ SIMPAN TOKEN KE COOKIE (SERVER ACTION)
      await storeCookies("token", data.token);

      toast.success("Login berhasil", {
        containerId: "toastLogin",
        autoClose: 1500,
        onClose: () => {
          router.push("/Dashboard");
        },
      });
    } catch (error) {
      console.error(error);
      toast.error("Terjadi kesalahan server", {
        containerId: "toastLogin",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-dvh w-full items-center justify-center">
      <ToastContainer
        containerId="toastLogin"
        position="top-right"
        autoClose={3000}
      />

      <div
        className="
          w-full bg-slate-100 p-5
          transition-all duration-300 ease-out
          hover:scale-[1.03] hover:shadow-xl
          md:w-1/2 lg:w-1/3
        "
      >
        <h1 className="mb-5 text-center text-2xl font-bold">Login</h1>

        <form onSubmit={handleLogin} noValidate className="space-y-6">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            placeholder="type your username"
            className="
              w-full p-2 border rounded-sm
              transition-all duration-300 ease-out
              focus:border-blue-500 focus:ring-2 focus:ring-blue-300
              focus:outline-none
              hover:scale-[1.03] hover:shadow-xl
            "
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="type your password"
            className="
              w-full p-2 border rounded-sm
              transition-all duration-300 ease-out
              focus:border-blue-500 focus:ring-2 focus:ring-blue-300
              focus:outline-none
              hover:scale-[1.03] hover:shadow-xl
            "
          />

          <button
            type="submit"
            disabled={loading}
            className="
              w-full rounded-sm bg-blue-500 p-2 text-white
              transition-all duration-300 ease-out
              hover:bg-blue-600 hover:scale-[1.03] hover:shadow-xl
              disabled:opacity-50
            "
          >
            {loading ? "LOGGING IN..." : "LOGIN"}
          </button>
        </form>

        <Link
          href="/register"
          className="
            mt-4 block w-full rounded-sm bg-blue-400 p-2 text-center text-white
            transition-all duration-300 ease-out
            hover:bg-blue-500 hover:scale-[1.03] hover:shadow-xl
          "
        >
          REGISTER ?
        </Link>
      </div>
    </div>
  );
}