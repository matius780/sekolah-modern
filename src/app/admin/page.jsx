"use client"

import { useState, useEffect } from "react"

import { useRouter } from "next/navigation"

import {
  addDoc,
  collection,
  onSnapshot,
  query,
  orderBy,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore"

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth"

import { db, auth } from "@/firebase/config"

import * as XLSX from "xlsx"

import { saveAs } from "file-saver"

export default function AdminPage() {

  const router = useRouter()

  // =========================
  // STATE BERITA
  // =========================
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [loading, setLoading] = useState(false)

  const [berita, setBerita] = useState([])

  const [editId, setEditId] = useState(null)

  // =========================
  // STATE PPDB
  // =========================
  const [ppdb, setPpdb] = useState([])

  // =========================
  // CEK LOGIN
  // =========================
  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (user) => {

      if (!user) {

        router.push("/login")

      }

    })

    return () => unsubscribe()

  }, [])

  // =========================
  // GET BERITA REALTIME
  // =========================
  useEffect(() => {

    const q = query(
      collection(db, "berita"),
      orderBy("createdAt", "desc")
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {

      const data = snapshot.docs.map((doc) => ({

        id: doc.id,
        ...doc.data(),

      }))

      setBerita(data)

    })

    return () => unsubscribe()

  }, [])

  // =========================
  // GET PPDB REALTIME
  // =========================
  useEffect(() => {

    const q = query(
      collection(db, "ppdb"),
      orderBy("createdAt", "desc")
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {

      const data = snapshot.docs.map((doc) => ({

        id: doc.id,
        ...doc.data(),

      }))

      setPpdb(data)

    })

    return () => unsubscribe()

  }, [])

  // =========================
  // UPLOAD & EDIT BERITA
  // =========================
  const uploadBerita = async () => {

    if (!title || !desc) {

      alert("Isi semua data terlebih dahulu")
      return

    }

    try {

      setLoading(true)

      // EDIT BERITA
      if (editId) {

        await updateDoc(doc(db, "berita", editId), {

          title,
          desc,

        })

        alert("Berita berhasil diupdate 🔥")

        setEditId(null)

      } else {

        // TAMBAH BERITA
        await addDoc(collection(db, "berita"), {

          title,
          desc,
          createdAt: Date.now(),

        })

        alert("Berita berhasil diupload 🔥")

      }

      setTitle("")
      setDesc("")

      setLoading(false)

    } catch (error) {

      console.log(error)

      alert(error.message)

      setLoading(false)

    }

  }

  // =========================
  // HAPUS BERITA
  // =========================
  const hapusBerita = async (id) => {

    const confirmDelete = confirm(
      "Yakin ingin menghapus berita?"
    )

    if (!confirmDelete) return

    try {

      await deleteDoc(doc(db, "berita", id))

      alert("Berita berhasil dihapus")

    } catch (error) {

      console.log(error)

      alert("Terjadi kesalahan")

    }

  }

  // =========================
  // EDIT BERITA
  // =========================
  const editBerita = (item) => {

    setTitle(item.title)

    setDesc(item.desc)

    setEditId(item.id)

    window.scrollTo({

      top: 0,
      behavior: "smooth",

    })

  }

  // =========================
  // HAPUS PPDB
  // =========================
  const hapusPpdb = async (id) => {

    const confirmDelete = confirm(
      "Yakin ingin menghapus data siswa?"
    )

    if (!confirmDelete) return

    try {

      await deleteDoc(doc(db, "ppdb", id))

      alert("Data berhasil dihapus")

    } catch (error) {

      console.log(error)

      alert("Terjadi kesalahan")

    }

  }

  // =========================
  // EXPORT EXCEL
  // =========================
  const exportExcel = () => {

    const dataExport = ppdb.map((item) => ({

      Nama: item.nama,

      Alamat: item.alamat,

      AsalSekolah: item.asalSekolah,

      NomorHP: item.nohp,

      Jurusan: item.jurusan,

      Email: item.email,

    }))

    const worksheet = XLSX.utils.json_to_sheet(dataExport)

    const workbook = XLSX.utils.book_new()

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "PPDB"
    )

    const excelBuffer = XLSX.write(workbook, {

      bookType: "xlsx",
      type: "array",

    })

    const fileData = new Blob([excelBuffer], {

      type: "application/octet-stream",

    })

    saveAs(fileData, "Data_PPDB.xlsx")

  }

  // =========================
  // LOGOUT
  // =========================
  const logout = async () => {

    await signOut(auth)

    alert("Logout berhasil")

    router.push("/login")

  }

  return (

    <div className="min-h-screen bg-[#031224] text-white p-10">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-14">

          <div>

            <p className="text-cyan-400 uppercase tracking-[5px] mb-4">

              Dashboard CMS

            </p>

            <h1 className="text-6xl font-black mb-4">

              Admin SMPN 1 Kajoran

            </h1>

            <p className="text-gray-400 text-xl leading-10 max-w-3xl">

              Dashboard modern untuk mengelola berita sekolah,
              galeri kegiatan, informasi PPDB,
              dan seluruh konten website sekolah realtime.

            </p>

          </div>

          {/* LOGOUT */}
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-400 px-8 py-4 rounded-2xl font-bold transition hover:scale-105"
          >

            Logout

          </button>

        </div>

        {/* FORM BERITA */}
        <div className="bg-[#072041]/80 border border-cyan-400/10 rounded-[40px] p-10 backdrop-blur-2xl shadow-2xl">

          <h2 className="text-4xl font-black mb-10">

            {editId ? "Edit Berita" : "Upload Berita"}

          </h2>

          {/* INPUT TITLE */}
          <div className="mb-8">

            <label className="block mb-4 text-lg">

              Judul Berita

            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masukkan judul berita..."
              className="w-full p-5 rounded-2xl bg-[#04152D] border border-cyan-400/10 outline-none"
            />

          </div>

          {/* TEXTAREA */}
          <div className="mb-10">

            <label className="block mb-4 text-lg">

              Isi Berita

            </label>

            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Masukkan isi berita..."
              className="w-full h-56 p-5 rounded-2xl bg-[#04152D] border border-cyan-400/10 outline-none"
            />

          </div>

          {/* BUTTON */}
          <button
            onClick={uploadBerita}
            className="bg-cyan-400 hover:bg-cyan-300 text-black px-10 py-5 rounded-2xl text-lg font-bold transition hover:scale-105"
          >

            {loading
              ? "Uploading..."
              : editId
              ? "Update Berita"
              : "Upload Berita"}

          </button>

        </div>

        {/* LIST BERITA */}
        <div className="mt-20">

          <h2 className="text-5xl font-black mb-10">

            Daftar Berita

          </h2>

          <div className="space-y-8">

            {berita.map((item) => {

              return (

                <div
                  key={item.id}
                  className="bg-[#072041]/80 border border-cyan-400/10 rounded-[35px] p-8 backdrop-blur-2xl"
                >

                  <h3 className="text-3xl font-bold mb-5">

                    {item.title}

                  </h3>

                  <p className="text-gray-300 leading-9 text-lg mb-8">

                    {item.desc}

                  </p>

                  <div className="flex gap-5">

                    <button
                      onClick={() => editBerita(item)}
                      className="bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-3 rounded-2xl font-bold transition"
                    >

                      Edit

                    </button>

                    <button
                      onClick={() => hapusBerita(item.id)}
                      className="bg-red-500 hover:bg-red-400 text-white px-6 py-3 rounded-2xl font-bold transition"
                    >

                      Hapus

                    </button>

                  </div>

                </div>

              )

            })}

          </div>

        </div>

        {/* DATA PPDB */}
        <div className="mt-24">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">

            <h2 className="text-5xl font-black">

              Data Pendaftar PPDB

            </h2>

            <button
              onClick={exportExcel}
              className="bg-green-500 hover:bg-green-400 text-white px-8 py-4 rounded-2xl font-bold transition hover:scale-105"
            >

              Export Excel

            </button>

          </div>

          <div className="space-y-8">

            {ppdb.map((item) => {

              return (

                <div
                  key={item.id}
                  className="bg-[#072041]/80 border border-cyan-400/10 rounded-[35px] p-8 backdrop-blur-2xl"
                >

                  <div className="grid md:grid-cols-2 gap-6">

                    <div>

                      <p className="text-gray-400 mb-2">

                        Nama Lengkap

                      </p>

                      <h3 className="text-2xl font-bold mb-6">

                        {item.nama}

                      </h3>

                    </div>

                    <div>

                      <p className="text-gray-400 mb-2">

                        Asal Sekolah

                      </p>

                      <h3 className="text-2xl font-bold mb-6">

                        {item.asalSekolah}

                      </h3>

                    </div>

                    <div>

                      <p className="text-gray-400 mb-2">

                        Nomor HP

                      </p>

                      <h3 className="text-2xl font-bold mb-6">

                        {item.nohp}

                      </h3>

                    </div>

                    <div>

                      <p className="text-gray-400 mb-2">

                        Jurusan

                      </p>

                      <h3 className="text-2xl font-bold mb-6">

                        {item.jurusan}

                      </h3>

                    </div>

                    <div className="md:col-span-2">

                      <p className="text-gray-400 mb-2">

                        Alamat

                      </p>

                      <p className="text-lg text-gray-300 leading-8 mb-6">

                        {item.alamat}

                      </p>

                    </div>

                    <div className="md:col-span-2">

                      <p className="text-gray-400 mb-2">

                        Email

                      </p>

                      <p className="text-lg text-gray-300 mb-8">

                        {item.email}

                      </p>

                    </div>

                  </div>

                  <button
                    onClick={() => hapusPpdb(item.id)}
                    className="bg-red-500 hover:bg-red-400 text-white px-6 py-3 rounded-2xl font-bold transition"
                  >

                    Hapus Data

                  </button>

                </div>

              )

            })}

          </div>

        </div>

      </div>

    </div>

  )

}