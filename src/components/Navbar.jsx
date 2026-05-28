"use client"

import MobileMenu from "./MobileMenu"

export default function Navbar({

  setShowProfil,
  setShowGuru,
  setShowBerita,
  setShowGaleri,
  setShowPrestasi,
  setShowPPDB,
  setShowKontak,

}) {

  return (

    <nav className="fixed top-0 left-0 w-full z-50 px-5 py-5">

      <div className="max-w-7xl mx-auto bg-white/5 backdrop-blur-2xl border border-cyan-400/10 rounded-3xl px-8 py-5 flex items-center justify-between shadow-2xl">

        {/* LOGO */}
        <div className="flex items-center gap-4">

          <img
            src="/images/logo.png"
            alt="logo"
            className="w-16 h-16 object-contain"
          />

          <div>

            <h1 className="text-2xl font-extrabold tracking-wide">
              SMP NEGERI 1 KAJORAN
            </h1>

            <p className="text-gray-400 text-sm">
              Sekolah Unggul & Berkarakter
            </p>

          </div>

        </div>

        {/* MENU DESKTOP */}
        <ul className="hidden md:flex gap-8 text-lg font-semibold">

          <li
            onClick={() => setShowProfil(prev => !prev)}
            className="hover:text-cyan-400 cursor-pointer"
          >
            Profil
          </li>

          <li
            onClick={() => setShowGuru(prev => !prev)}
            className="hover:text-cyan-400 cursor-pointer"
          >
            Guru & Staff
          </li>

          <li
            onClick={() => setShowBerita(prev => !prev)}
            className="hover:text-cyan-400 cursor-pointer"
          >
            Berita
          </li>

          <li
            onClick={() => setShowGaleri(prev => !prev)}
            className="hover:text-cyan-400 cursor-pointer"
          >
            Galeri
          </li>

          <li
            onClick={() => setShowPrestasi(prev => !prev)}
            className="hover:text-cyan-400 cursor-pointer"
          >
            Prestasi
          </li>

          <li
            onClick={() => setShowPPDB(prev => !prev)}
            className="hover:text-cyan-400 cursor-pointer"
          >
            PPDB
          </li>

          <li
            onClick={() => setShowKontak(prev => !prev)}
            className="hover:text-cyan-400 cursor-pointer"
          >
            Kontak
          </li>

        </ul>

        {/* MOBILE MENU */}
        <MobileMenu
          setShowProfil={setShowProfil}
          setShowGuru={setShowGuru}
          setShowBerita={setShowBerita}
          setShowGaleri={setShowGaleri}
          setShowPrestasi={setShowPrestasi}
          setShowPPDB={setShowPPDB}
          setShowKontak={setShowKontak}
        />

      </div>

    </nav>

  )
}