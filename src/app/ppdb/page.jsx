"use client"

import { useState } from "react"

import {
  addDoc,
  collection,
} from "firebase/firestore"

import { db } from "@/firebase/config"

export default function PPDBPage() {

  const [nama, setNama] = useState("")
  const [alamat, setAlamat] = useState("")
  const [asalSekolah, setAsalSekolah] = useState("")
  const [nohp, setNohp] = useState("")
  const [jurusan, setJurusan] = useState("")
  const [email, setEmail] = useState("")

  const [loading, setLoading] = useState(false)

  const daftarPPDB = async () => {

    if (
      !nama ||
      !alamat ||
      !asalSekolah ||
      !nohp ||
      !jurusan ||
      !email
    ) {

      alert("Lengkapi semua data")
      return

    }

    try {

      setLoading(true)

      await addDoc(collection(db, "ppdb"), {

        nama,
        alamat,
        asalSekolah,
        nohp,
        jurusan,
        email,
        createdAt: Date.now(),

      })

      alert("Pendaftaran berhasil 🔥")

      setNama("")
      setAlamat("")
      setAsalSekolah("")
      setNohp("")
      setJurusan("")
      setEmail("")

      setLoading(false)

    } catch (error) {

      console.log(error)

      alert(error.message)

      setLoading(false)

    }

  }

  return (

    <div className="min-h-screen bg-[#031224] text-white px-6 py-20">

      <div className="max-w-4xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-16">

          <p className="text-cyan-400 uppercase tracking-[5px] mb-4">

            Penerimaan Peserta Didik Baru

          </p>

          <h1 className="text-6xl font-black mb-6">

            PPDB ONLINE

          </h1>

          <p className="text-gray-400 text-xl leading-10">

            Sistem pendaftaran siswa baru modern berbasis digital realtime.

          </p>

        </div>

        {/* FORM */}
        <div className="bg-[#072041]/80 border border-cyan-400/10 rounded-[40px] p-10 backdrop-blur-2xl">

          {/* NAMA */}
          <div className="mb-6">

            <label className="block mb-3 text-lg">

              Nama Lengkap

            </label>

            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full p-5 rounded-2xl bg-[#04152D] outline-none"
            />

          </div>

          {/* ALAMAT */}
          <div className="mb-6">

            <label className="block mb-3 text-lg">

              Alamat

            </label>

            <textarea
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              className="w-full p-5 rounded-2xl bg-[#04152D] outline-none h-36"
            />

          </div>

          {/* ASAL SEKOLAH */}
          <div className="mb-6">

            <label className="block mb-3 text-lg">

              Asal Sekolah

            </label>

            <input
              type="text"
              value={asalSekolah}
              onChange={(e) => setAsalSekolah(e.target.value)}
              className="w-full p-5 rounded-2xl bg-[#04152D] outline-none"
            />

          </div>

          {/* NO HP */}
          <div className="mb-6">

            <label className="block mb-3 text-lg">

              Nomor HP

            </label>

            <input
              type="text"
              value={nohp}
              onChange={(e) => setNohp(e.target.value)}
              className="w-full p-5 rounded-2xl bg-[#04152D] outline-none"
            />

          </div>

          {/* JURUSAN */}
          <div className="mb-6">

            <label className="block mb-3 text-lg">

              Jurusan

            </label>

            <select
              value={jurusan}
              onChange={(e) => setJurusan(e.target.value)}
              className="w-full p-5 rounded-2xl bg-[#04152D] outline-none"
            >

              <option value="">Pilih Jurusan</option>

              <option value="IPA">IPA</option>

              <option value="IPS">IPS</option>

            </select>

          </div>

          {/* EMAIL */}
          <div className="mb-10">

            <label className="block mb-3 text-lg">

              Email

            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-5 rounded-2xl bg-[#04152D] outline-none"
            />

          </div>

          {/* BUTTON */}
          <button
            onClick={daftarPPDB}
            className="w-full bg-cyan-400 hover:bg-cyan-300 text-black py-5 rounded-2xl text-lg font-bold transition hover:scale-105"
          >

            {loading ? "Loading..." : "Daftar Sekarang"}

          </button>

        </div>

      </div>

    </div>

  )

}