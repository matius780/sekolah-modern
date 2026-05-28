"use client"

import { useState } from "react"

import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import Footer from "@/components/Footer"
import BeritaSlider from "@/components/BeritaSlider"

export default function Home() {

  const [showProfil, setShowProfil] = useState(false)
  const [showBerita, setShowBerita] = useState(false)
  const [showGaleri, setShowGaleri] = useState(false)
  const [showPrestasi, setShowPrestasi] = useState(false)
  const [showPPDB, setShowPPDB] = useState(false)
  const [showKontak, setShowKontak] = useState(false)
  const [showGuru, setShowGuru] = useState(false)

  return (

    <main className="bg-[#031224] overflow-hidden text-white">

      {/* NAVBAR */}
      <Navbar
        setShowProfil={setShowProfil}
        setShowGuru={setShowGuru}
        setShowBerita={setShowBerita}
        setShowGaleri={setShowGaleri}
        setShowPrestasi={setShowPrestasi}
        setShowPPDB={setShowPPDB}
        setShowKontak={setShowKontak}
      />

      {/* HERO */}
      <Hero
        setShowProfil={setShowProfil}
        setShowPPDB={setShowPPDB}
      />

      {/* BERITA */}
      {showBerita && <BeritaSlider />}

      {/* FOOTER */}
      <Footer />

    </main>

  )
}
