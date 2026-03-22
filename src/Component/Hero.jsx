import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

export default function Hero() {
  return (
    <div className="w-full bg-gradient-to-r from-blue-600 to-purple-600 pt-20 pb-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 md:px-0 items-center">

        {/* LEFT TEXT */}
        <div className="text-white space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Welcome to <span className="text-yellow-300 drop-shadow">MediCare+</span> Hospital
          </h1>

          <p className="text-lg opacity-90">
            Modern care, compassionate doctors, advanced diagnostics — all under one roof.
          </p>

          <div className="flex gap-4">
            <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition-all duration-300">
              BOOK APPOINTMENT
            </button>

            <button className="border border-white text-white font-semibold px-6 py-3 rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300">
              MEET DOCTORS
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE SLIDER */}
        <div className="w-full">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 2000 }}
            loop={true}
            className="rounded-2xl shadow-2xl hover:scale-[1.03] transition-transform duration-500"
          >
            <SwiperSlide>
              <img
                src="/hospital1.png"
                alt="Hospital building"
                className="w-full h-[350px] object-cover rounded-2xl"
              />
            </SwiperSlide>

            <SwiperSlide>
              <img
                src="/hospital2.png"
                alt="Hospital building"
                className="w-full h-[350px] object-cover rounded-2xl"
              />
            </SwiperSlide>

            <SwiperSlide>
              <img
                src="/hospital3.png"
                alt="Hospital building"
                className="w-full h-[350px] object-cover rounded-2xl"
              />
            </SwiperSlide>
          </Swiper>
        </div>

      </div>
    </div>
  );
}
