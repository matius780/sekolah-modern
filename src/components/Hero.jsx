"use client"

import { motion } from "framer-motion"

export default function Hero({

  setShowProfil,
  setShowPPDB,

}) {

  return (

    <section className="relative min-h-screen flex items-center overflow-hidden pt-36">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#031224] via-[#083B73] to-[#031224]"></div>

      {/* GLOW */}
      <div className="absolute top-[-200px] left-[-150px] w-[500px] h-[500px] bg-cyan-400/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-[-200px] right-[-150px] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl"></div>

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center px-6"
      >

        {/* LEFT */}
        <div>

          <p className="text-cyan-400 uppercase tracking-[5px] mb-5">
            Selamat Datang
          </p>

          <h1 className="text-7xl md:text-8xl font-black leading-tight mb-8">

            SMPN 1 <br />
            KAJORAN

          </h1>

          <p className="text-xl leading-10 text-gray-300 max-w-2xl mb-12">

            Sekolah modern berbasis teknologi yang membentuk
            generasi unggul, religius, kreatif,
            dan berkarakter menuju Indonesia maju.

          </p>

          {/* BUTTON */}
          <div className="flex flex-wrap gap-6">

            <button
              onClick={() => setShowProfil(prev => !prev)}
              className="bg-cyan-400 hover:bg-cyan-300 text-black px-10 py-5 rounded-2xl text-lg font-bold transition hover:scale-105"
            >
              Profil Sekolah
            </button>

            <button
              onClick={() => setShowPPDB(prev => !prev)}
              className="border-2 border-cyan-400 hover:bg-cyan-400 hover:text-black px-10 py-5 rounded-2xl text-lg font-bold transition hover:scale-105"
            >
              PPDB Online
            </button>

          </div>

        </div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative flex justify-center"
        >

          <div className="absolute inset-0 bg-cyan-400/20 blur-3xl rounded-[50px]"></div>

          <div className="relative bg-white/5 backdrop-blur-2xl border border-cyan-400/20 p-4 rounded-[40px] shadow-[0_0_60px_rgba(0,255,255,0.15)]">

            <img
              src="/images/sekolah.jpg"
              alt="Sekolah"
              className="w-[550px] rounded-[35px]"
            />

          </div>

        </motion.div>

      </motion.div>

    </section>

  )
}