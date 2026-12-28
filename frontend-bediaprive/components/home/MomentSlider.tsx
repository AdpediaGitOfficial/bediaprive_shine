"use client";

import React, { useRef, useMemo } from "react";
import { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCreative, Keyboard } from "swiper/modules";
import { Moment } from "@/types";
import MomentCard from "./MomentCard";
import "swiper/css";
import "swiper/css/effect-creative";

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
className="moment-ring"
modules={[Autoplay, EffectCreative, Keyboard]}
effect="creative"
// Each photo further out turns inwards and comes closer, so the row curves
// around the visitor.
creativeEffect={{
limitProgress: 3,
prev: { translate: ["-102%", 0, 55], rotate: [0, 20, 0] },
next: { translate: ["102%", 0, 55], rotate: [0, -20, 0] },
}}
centeredSlides
grabCursor
keyboard={{ onlyInViewport: true }}
spaceBetween={0}
slidesPerView="auto"
    autoplay={{
      delay: 5000,
      disableOnInteraction: false,
    }}

    speed={1000}
    loop={true}
    slidesPerGroup={1}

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
