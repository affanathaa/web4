"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const request = { username, phone, name, password };
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admins`;

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "App-Key": process.env.NEXT_PUBLIC_APP_KEY || "",
        },
        body: JSON.stringify(request),
      });

      const responseData = await response.json().catch(() => ({}));

      if (!response.ok) {
        alert(responseData.message || "Register gagal");
        return;
      }

      alert(responseData.message || "Register berhasil");
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan pada server");
    }
  }

  return (
    <div className="flex h-dvh w-full items-center justify-center">
      <form
        onSubmit={handleRegister}
        className="
          w-full bg-slate-100 p-5
          transition-all duration-300 ease-out
          hover:scale-[1.03] hover:shadow-xl
          md:w-1/2 lg:w-1/3
        "
      >
        <h1 className="mb-5 text-center text-2xl font-bold">Register</h1>

        <input
          type="text"
          placeholder="masukkan username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="
            w-full p-2 border rounded-sm
            transition-all duration-300 ease-out
            focus:border-blue-500 focus:ring-2 focus:ring-blue-300
            focus:outline-none
            hover:scale-[1.03] hover:shadow-xl
          "
        />

        <input
          type="text"
          inputMode="numeric"
          placeholder="masukkan nomer"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="
            mt-7 w-full p-2 border rounded-sm
            transition-all duration-300 ease-out
            focus:border-blue-500 focus:ring-2 focus:ring-blue-300
            focus:outline-none
            hover:scale-[1.03] hover:shadow-xl
          "
        />

        <input
          type="text"
          placeholder="masukkan nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="
            mt-7 w-full p-2 border rounded-sm
            transition-all duration-300 ease-out
            focus:border-blue-500 focus:ring-2 focus:ring-blue-300
            focus:outline-none
            hover:scale-[1.03] hover:shadow-xl
          "
        />

        <input
          type="password"
          placeholder="masukkan password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="
            mt-7 w-full p-2 border rounded-sm
            transition-all duration-300 ease-out
            focus:border-blue-500 focus:ring-2 focus:ring-blue-300
            focus:outline-none
            hover:scale-[1.03] hover:shadow-xl
          "
        />

        <button
          type="submit"
          className="
            mt-10 w-full rounded-sm bg-blue-500 p-2 text-white
            transition-all duration-300 ease-out
            hover:bg-blue-600 hover:scale-[1.03] hover:shadow-xl
          "
        >
          REGISTER
        </button>

        <Link
          href="/login"
          className="mt-4 block text-center text-blue-500"
        >
          Sudah punya akun? Login
        </Link>
      </form>
    </div>
  );
}