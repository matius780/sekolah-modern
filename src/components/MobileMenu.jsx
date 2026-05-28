"use client"

import { useState } from "react"
import { FaBars, FaTimes } from "react-icons/fa"

export default function MobileMenu({

  setShowProfil,
  setShowGuru,
  setShowBerita,
  setShowGaleri,
  setShowPrestasi,
  setShowPPDB,
  setShowKontak,

}) {

  const [open, setOpen] = useState(false)

  const closeMenu = () => {
    setOpen(false)
  }

  return (

    <div className="md:hidden">

      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="text-white text-2xl"
      >

        {open ? <FaTimes /> : <FaBars />}

      </button>

      {/* MENU */}
      {open && (

        <div className="absolute top-24 right-5 w-72 bg-[#072041]/95 backdrop-blur-2xl border border-cyan-400/20 rounded-[30px] p-8 shadow-2xl z-50 animate-fadeIn">

          <div className="flex flex-col gap-6 text-lg font-semibold">

            <button
              onClick={() => {
                setShowProfil(prev => !prev)
                closeMenu()
              }}
              className="hover:text-cyan-400 text-left transition"
            >
              Profil
            </button>

            <button
              onClick={() => {
                setShowGuru(prev => !prev)
                closeMenu()
              }}
              className="hover:text-cyan-400 text-left transition"
            >
              Guru & Staff
            </button>

            <button
              onClick={() => {
                setShowBerita(prev => !prev)
                closeMenu()
              }}
              className="hover:text-cyan-400 text-left transition"
            >
              Berita
            </button>

            <button
              onClick={() => {
                setShowGaleri(prev => !prev)
                closeMenu()
              }}
              className="hover:text-cyan-400 text-left transition"
            >
              Galeri
            </button>

            <button
              onClick={() => {
                setShowPrestasi(prev => !prev)
                closeMenu()
              }}
              className="hover:text-cyan-400 text-left transition"
            >
              Prestasi
            </button>

            <button
              onClick={() => {
                setShowPPDB(prev => !prev)
                closeMenu()
              }}
              className="hover:text-cyan-400 text-left transition"
            >
              PPDB
            </button>

            <button
              onClick={() => {
                setShowKontak(prev => !prev)
                closeMenu()
              }}
              className="hover:text-cyan-400 text-left transition"
            >
              Kontak
            </button>

          </div>

        </div>

      )}

    </div>

  )
}