// src/components/HomeBanner.jsx
"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Link from "next/link";

import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  {
    id: 1,
    title: "Welcome to NoteVerse",
    subtitle: "Discover, Share, and Learn with Our Community",
    image: "https://picsum.photos/1600/500?random=1",
    link: "/posts",
    buttonText: "Explore Posts",
  },
  {
    id: 2,
    title: "Write Your First Blog",
    subtitle: "Share your ideas and thoughts with the world",
    image: "https://picsum.photos/1600/500?random=2",
    link: "/add-post",
    buttonText: "Create Post",
  },
  {
    id: 3,
    title: "Boost Your Knowledge",
    subtitle: "Read high-quality posts from other creators",
    image: "https://picsum.photos/1600/500?random=3",
    link: "/posts",
    buttonText: "Browse Posts",
  },
];

// Custom Prev Arrow
const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur text-white"
  >
    <ChevronLeft size={18} />
  </button>
);

// Custom Next Arrow
const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur text-white"
  >
    <ChevronRight size={18} />
  </button>
);

export default function HomeBanner() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 4500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="relative w-full">
      <Slider {...settings}>
        {banners.map((banner) => (
          <div key={banner.id} className="relative">
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-[400px] md:h-[500px] object-cover rounded-lg"
            />

            {/* Overlay Content */}
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center md:items-start p-16 text-white rounded-lg">
              <h2 className="text-3xl md:text-5xl font-bold mb-2 text-center">
                {banner.title}
              </h2>
              <p className="text-lg md:text-2xl text-center mb-4">
                {banner.subtitle}
              </p>
              <Link href={banner.link} className="btn btn-primary text-lg">
                {banner.buttonText}
              </Link>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
