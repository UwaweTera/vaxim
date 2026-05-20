"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { heroSlides } from "@/data/hero-slides";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";

function ChevronLeft() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default function HeroSlider() {
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      swiperRef.current?.autoplay?.start();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="hero-model-frame">
        <Swiper
          modules={[Navigation, EffectFade, Autoplay]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop
          speed={600}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
            waitForTransition: true,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            swiper.autoplay?.start();
          }}
          className="hero-swiper"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={slide.id}>
              <div className="hero-slide-inner relative h-full w-full">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 1024px) 88vw, 480px"
                  className="object-cover object-top"
                  priority={index === 0}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="hero-nav">
        <button
          type="button"
          className="hero-slider-btn"
          aria-label="Previous slide"
          onClick={() => {
            swiperRef.current?.slidePrev();
            swiperRef.current?.autoplay?.start();
          }}
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          className="hero-slider-btn"
          aria-label="Next slide"
          onClick={() => {
            swiperRef.current?.slideNext();
            swiperRef.current?.autoplay?.start();
          }}
        >
          <ChevronRight />
        </button>
      </div>
    </>
  );
}
