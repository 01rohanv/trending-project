"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import trendingData from "../data/trending.json";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Trending() {
  return (
    <section className="px-6 py-12 bg-green-100">
      <h2 className="text-sm font-semibold text-gray-800 mb-6 uppercase">
        Trending / Most Read
      </h2>

      <Swiper
        modules={[Pagination]}
        spaceBetween={20}
        slidesPerView={2}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
          1280: { slidesPerView: 5 },
        }}
      >
        {trendingData.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="flex flex-col items-center">
              <Image
                src={item.image_url}
                alt={item.title}
                width={200}
                height={280}
                className="rounded-md shadow-md object-cover"
                loading="lazy"
              />

              <div className="flex items-center justify-center gap-3 mt-3">
                <button className="w-9 h-9 flex items-center justify-center border border-green-500 rounded-full bg-white hover:bg-green-50 transition">
                  <span className="text-lg text-green-500">⋮</span>
                </button>

                <button className="bg-green-600 text-white px-6 py-2 rounded-full font-medium text-sm hover:bg-green-700 transition">
                  {item.buttonText || "READ"}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
