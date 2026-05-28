"use client"

import { useEffect, useState } from "react"

import {
  collection,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore"

import { db } from "@/firebase/config"

import { Swiper, SwiperSlide } from "swiper/react"

import "swiper/css"
import "swiper/css/pagination"

import { Pagination, Autoplay } from "swiper/modules"

export default function BeritaSlider() {

  const [berita, setBerita] = useState([])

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

  return (

    <section className="relative py-32 px-6 overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#031224] via-[#072041] to-[#031224]"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-16">

          <p className="text-cyan-400 uppercase tracking-[5px] mb-4">

            Informasi Sekolah

          </p>

          <h2 className="text-6xl font-black text-white">

            Berita Terbaru

          </h2>

        </div>

        {/* SWIPER */}
        <Swiper

          modules={[Pagination, Autoplay]}

          pagination={{ clickable: true }}

          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}

          loop={true}

          spaceBetween={30}

          breakpoints={{

            0: {
              slidesPerView: 1,
            },

            768: {
              slidesPerView: 2,
            },

            1200: {
              slidesPerView: 3,
            },

          }}

        >

          {berita.map((item) => (

            <SwiperSlide key={item.id}>

              <div className="bg-[#072041]/80 backdrop-blur-2xl rounded-[35px] overflow-hidden border border-cyan-400/10 shadow-2xl hover:scale-105 transition duration-500">

                {/* IMAGE */}
                <div className="overflow-hidden">

                  <img
                    src="/images/sekolah.jpg"
                    alt="berita"
                    className="h-64 w-full object-cover hover:scale-110 transition duration-700"
                  />

                </div>

                {/* CONTENT */}
                <div className="p-8">

                  <h3 className="text-3xl font-bold text-white mb-5">

                    {item.title}

                  </h3>

                  <p className="text-gray-300 leading-9 text-lg mb-8">

                    {item.desc}

                  </p>

                  <button className="bg-cyan-400 hover:bg-cyan-300 text-black px-6 py-3 rounded-2xl font-bold transition hover:scale-105">

                    Baca Selengkapnya

                  </button>

                </div>

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>

  )

}