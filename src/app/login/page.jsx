"use client"

import { useState } from "react"

import { useRouter } from "next/navigation"

import {
  signInWithEmailAndPassword,
} from "firebase/auth"

import { auth } from "@/firebase/config"

export default function LoginPage() {

  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const login = async () => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      )

      alert("Login berhasil 🔥")

      router.push("/admin")

    } catch (error) {

      alert("Email atau password salah")

      console.log(error)

    }

  }

  return (

    <div className="min-h-screen bg-[#031224] flex items-center justify-center px-6">

      <div className="w-full max-w-xl bg-[#072041]/80 border border-cyan-400/10 rounded-[40px] p-10 backdrop-blur-2xl">

        <h1 className="text-5xl font-black text-white mb-10">

          Login Admin

        </h1>

        <div className="mb-6">

          <input
            type="email"
            placeholder="Email Admin"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-5 rounded-2xl bg-[#04152D] text-white outline-none"
          />

        </div>

        <div className="mb-10">

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-5 rounded-2xl bg-[#04152D] text-white outline-none"
          />

        </div>

        <button
          onClick={login}
          className="w-full bg-cyan-400 hover:bg-cyan-300 text-black py-5 rounded-2xl text-lg font-bold transition hover:scale-105"
        >

          Login Admin

        </button>

      </div>

    </div>

  )

}