"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "接待前台与等候区",
    description: "明亮入口、舒适座椅和洗护用品陈列，方便到店沟通与等候。",
    image: "/assets/reception-waiting.png",
    alt: "泡泡爪宠物洗护店接待前台与等候区",
  },
  {
    title: "透明洗护区",
    description: "玻璃分区、独立洗护台和防滑地面，让清洁过程更直观。",
    image: "/assets/transparent-wash-area.png",
    alt: "泡泡爪宠物洗护店透明洗护区",
  },
  {
    title: "恒温吹干护理区",
    description: "专业吹干设备与护理台分区摆放，减少等待和噪音压力。",
    image: "/assets/drying-care-room.png",
    alt: "泡泡爪宠物洗护店恒温吹干护理区",
  },
  {
    title: "猫咪独立低压洗护室",
    description: "独立安静空间、休息格与低刺激动线，适合敏感猫咪。",
    image: "/assets/cat-quiet-room.png",
    alt: "泡泡爪宠物洗护店猫咪独立低压洗护室",
  },
];

export function GalleryCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % slides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  const showSlide = (index: number) => {
    setCurrentSlide((index + slides.length) % slides.length);
  };

  return (
    <div className="relative overflow-hidden rounded-lg border border-line bg-white shadow-soft" aria-label="门店环境轮播图">
      <div className="flex transition-transform duration-[420ms] ease-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        {slides.map((slide) => (
          <figure className="relative min-w-full bg-[#dfecee]" key={slide.title}>
            <div className="relative h-[430px] min-h-[360px] md:h-[min(62vw,610px)]">
              <Image className="object-cover" src={slide.image} alt={slide.alt} fill sizes="(max-width: 768px) 100vw, 1120px" />
            </div>
            <figcaption className="absolute bottom-[42px] left-3.5 right-3.5 max-w-[420px] rounded-lg bg-[#19272d]/75 px-5 py-[18px] text-white backdrop-blur md:bottom-6 md:left-6 md:right-6">
              <strong className="mb-1 block text-xl">{slide.title}</strong>
              <span className="text-white/85">{slide.description}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <button
        className="absolute left-[18px] top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-0 bg-white/90 text-3xl leading-none text-ink transition hover:bg-white"
        type="button"
        aria-label="上一张环境图"
        onClick={() => showSlide(currentSlide - 1)}
      >
        ‹
      </button>
      <button
        className="absolute right-[18px] top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-0 bg-white/90 text-3xl leading-none text-ink transition hover:bg-white"
        type="button"
        aria-label="下一张环境图"
        onClick={() => showSlide(currentSlide + 1)}
      >
        ›
      </button>
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center gap-2" aria-hidden="true">
        {slides.map((slide, index) => (
          <span
            className={`h-[9px] rounded-full bg-white transition-all ${index === currentSlide ? "w-[26px]" : "w-[9px] bg-white/60"}`}
            key={slide.title}
          />
        ))}
      </div>
    </div>
  );
}
