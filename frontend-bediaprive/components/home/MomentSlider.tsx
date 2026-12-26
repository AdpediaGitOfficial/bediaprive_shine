"use client";

import React, { useRef, useMemo } from "react";
import { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { Moment } from "@/types";
import MomentCard from "./MomentCard";
import "swiper/css";
import "swiper/css/navigation";

interface MomentSliderProps {
moments: Moment[];
onSlideChange?: (activeIndex: number) => void;
}

const MomentSlider: React.FC<MomentSliderProps> = ({
moments,
onSlideChange,
}) => {
const swiperRef = useRef<SwiperType | null>(null);

// ⭐ Duplicate slides to make loop always possible
const safeMoments = useMemo(() => {
if (!moments) return [];
if (moments.length < 12) {
return [...moments, ...moments, ...moments];
}
return moments;
}, [moments]);

return ( <div className="relative">
<Swiper
modules={[Navigation, Autoplay]}
spaceBetween={20}
slidesPerView={1}
    autoplay={{
      delay: 5000,
      disableOnInteraction: false,
    }}

    speed={1000}
    loop={true}
    slidesPerGroup={1}

    breakpoints={{
      640: { slidesPerView: 2, spaceBetween: 10 },
      1024: { slidesPerView: 3, spaceBetween: 10 },
      1440: { slidesPerView: 5, spaceBetween: 10 },
      1920: { slidesPerView: 7, spaceBetween: 8 },
    }}

    onSwiper={(swiper) => {
      swiperRef.current = swiper;
    }}

    onSlideChange={(swiper) => {
      onSlideChange?.(swiper.realIndex);
    }}
  >
    {safeMoments.map((moment, i) => (
      <SwiperSlide key={`${moment._id}-${i}`}>
        <MomentCard moment={moment} />
      </SwiperSlide>
    ))}
  </Swiper>
</div>
);
};

export default MomentSlider;
