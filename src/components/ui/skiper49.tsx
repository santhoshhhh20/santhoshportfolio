"use client";

import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { cn } from "@/lib/utils";

export interface CarouselImageItem {
  src: string;
  alt: string;
  title?: string;
  year?: number | string;
}

export const Carousel_003 = ({
  images,
  className,
  showPagination = false,
  showNavigation = false,
  loop = true,
  autoplay = false,
  spaceBetween = 0,
  onItemClick,
}: {
  images: CarouselImageItem[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  spaceBetween?: number;
  onItemClick?: (index: number) => void;
}) => {
  const css = `
  .Carousal_003 {
    width: 100%;
    height: 370px;
    padding-top: 12px !important;
    padding-bottom: 48px !important;
  }

  .Carousal_003 .swiper-slide {
    background-position: center;
    background-size: cover;
    width: min(265px, 72vw);
    height: 310px;
    border-radius: 16px;
    overflow: hidden;
  }

  .Carousal_003 .swiper-pagination-bullet {
    background-color: rgba(215, 226, 234, 0.35) !important;
    opacity: 1 !important;
  }

  .Carousal_003 .swiper-pagination-bullet-active {
    background-color: #d90429 !important;
    transform: scale(1.2);
  }
`;

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        duration: 0.35,
        delay: 0.1,
      }}
      className={cn("relative w-full max-w-4xl mx-auto px-2", className)}
    >
      <style>{css}</style>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full"
      >
        <Swiper
          spaceBetween={spaceBetween}
          autoplay={
            autoplay
              ? {
                  delay: 2200,
                  disableOnInteraction: true,
                }
              : false
          }
          effect="coverflow"
          grabCursor={true}
          slidesPerView="auto"
          centeredSlides={true}
          loop={loop}
          coverflowEffect={{
            rotate: 40,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={
            showPagination
              ? {
                  clickable: true,
                }
              : false
          }
          navigation={
            showNavigation
              ? {
                  nextEl: ".swiper-button-next",
                  prevEl: ".swiper-button-prev",
                }
              : false
          }
          className="Carousal_003"
          modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
        >
          {images.map((image, index) => (
            <SwiperSlide
              key={`${image.src}-${index}`}
              onClick={() => onItemClick?.(index)}
              className="relative cursor-pointer border border-white/15 bg-zinc-950 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
            >
              <img
                className="h-full w-full object-cover"
                src={image.src}
                alt={image.alt}
                loading="lazy"
              />
              {(image.title || image.year) && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3.5 pb-3 pt-10 font-mono">
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase text-white">
                    <span className="truncate font-semibold">{image.title}</span>
                    {image.year && <span className="shrink-0 text-white/65">{image.year}</span>}
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
          {showNavigation && (
            <div>
              <div className="swiper-button-next after:hidden">
                <ChevronRightIcon className="h-6 w-6 text-white" />
              </div>
              <div className="swiper-button-prev after:hidden">
                <ChevronLeftIcon className="h-6 w-6 text-white" />
              </div>
            </div>
          )}
        </Swiper>
      </motion.div>
    </motion.div>
  );
};

export const Skiper49 = ({
  images,
  onItemClick,
}: {
  images: CarouselImageItem[];
  onItemClick?: (index: number) => void;
}) => {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden">
      <Carousel_003
        images={images}
        showPagination
        loop
        onItemClick={onItemClick}
      />
    </div>
  );
};
