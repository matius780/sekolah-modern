"use client"

import { db } from "@/firebase/config"

export default function TestPage() {

  console.log(db)

  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center text-5xl">

      Firebase Connected 🔥

    </div>

  )

}