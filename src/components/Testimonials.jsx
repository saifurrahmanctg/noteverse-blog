"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const testimonials = [
  {
    name: "Alice Johnson",
    role: "Entrepreneur",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "This platform transformed my business! Highly recommend to anyone looking at.",
  },
  {
    name: "Michael Smith",
    role: "Designer",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    quote: "Amazing experience! The interface is sleek and very user-friendly.",
  },
  {
    name: "Sophia Lee",
    role: "Content Creator",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    quote:
      "I love how intuitive everything is. It saves me so much time every day!",
  },
  {
    name: "David Brown",
    role: "Developer",
    photo: "https://randomuser.me/api/portraits/men/85.jpg",
    quote:
      "The support and features are top-notch. Can't imagine working without it now.",
  },
  {
    name: "Emma Wilson",
    role: "Marketer",
    photo: "https://randomuser.me/api/portraits/women/12.jpg",
    quote: "Professional and sleek design, easy to use, and super effective.",
  },
  {
    name: "James Taylor",
    role: "Entrepreneur",
    photo: "https://randomuser.me/api/portraits/men/19.jpg",
    quote:
      "The best decision I made this year! My workflow has never been smoother.",
  },
];

export default function TestimonialSection() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">What Our Users Say</h2>
        <p className="text-gray-400 mb-12">
          See how our platform has helped amazing people achieve their goals.
        </p>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={true}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="bg-gray-200 p-6 rounded-xl shadow-lg flex flex-col items-center text-center">
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-20 h-20 rounded-full mb-4 object-cover border-2 border-indigo-500"
                />
                <p className="text-gray-800 italic mb-4">"{t.quote}"</p>
                <h3 className="text-indigo-700 font-semibold text-lg">
                  {t.name}
                </h3>
                <span className="text-indigo-600 text-sm">{t.role}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
