import Button from "@/components/common/Button/Button";
import React, { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

export default function FeaturesCarousel() {
  const t = useTranslations("featuresCarousel");
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const videoRefs = useRef([]);

  const slides = [
    {
      title: t("slides.0.title"),
      description: t("slides.0.description"),
      video:
        "https://mccdn.me/martcdn/next-lp/contents/instagram-redesign/instagram-features-bg_01.mp4",
    },
    {
      title: t("slides.1.title"),
      description: t("slides.1.description"),
      video:
        "https://mccdn.me/martcdn/next-lp/contents/instagram-redesign/instagram-features-bg_02.mp4",
    },
    {
      title: t("slides.2.title"),
      description: t("slides.2.description"),
      video:
        "https://mccdn.me/martcdn/next-lp/contents/instagram-redesign/instagram-features-bg_03.mp4",
    },
    {
      title: t("slides.3.title"),
      description: t("slides.3.description"),
      video:
        "https://mccdn.me/martcdn/next-lp/contents/instagram-redesign/instagram-features-bg_04.mp4",
    },
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Handle scroll-based slide progression
    const handleScroll = () => {
      if (!containerRef.current) return;

      const { top, height } = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate progress through the carousel section
      const carouselTop = top;
      const carouselHeight = height;
      const scrollProgress = -carouselTop / (carouselHeight - windowHeight);
      const clampedProgress = Math.max(0, Math.min(1, scrollProgress));

      // Determine active slide based on scroll progress
      const slideIndex = Math.floor(clampedProgress * slides.length);
      const newActiveSlide = Math.min(slideIndex, slides.length - 1);

      setActiveSlide(newActiveSlide);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [slides.length]);

  // Handle video playback
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (video) {
        if (idx === activeSlide) {
          video.play().catch(() => {});
          video.style.opacity = "1";
          video.style.transition = "opacity 0.7s ease-out";
        } else {
          video.pause();
          video.style.opacity = "0";
          video.style.transition = "opacity 0.5s ease-out";
        }
      }
    });
  }, [activeSlide]);

  return (
    <div ref={containerRef} className="relative w-full bg-white">
      <div
        ref={contentRef}
        className="w-full h-screen bg-white flex flex-col lg:flex-row overflow-hidden sticky top-0"
      >
        <div className="w-full lg:w-1/2 bg-amethyst flex items-center justify-center px-4 sm:px-6 md:px-8 py-8 lg:py-12 relative order-2 lg:order-1">
          <div className="text-center w-full">
            <div className="absolute top-4 sm:top-6 lg:top-30 left-1/2 transform -translate-x-1/2 flex gap-2 sm:gap-3 z-20">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`transition-all duration-500 h-1 rounded-full ${
                    idx === activeSlide
                      ? "w-6 sm:w-8 bg-white"
                      : "w-2 bg-white/40 hover:bg-white/60"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="mt-12 sm:mt-14 lg:mt-16 relative h-48 sm:h-56 md:h-64">
              {slides.map((slide, idx) => (
                <div
                  key={idx}
                  className="transition-all duration-700 flex flex-col items-center absolute inset-0"
                  style={{
                    opacity: idx === activeSlide ? 1 : 0,
                    pointerEvents: idx === activeSlide ? "auto" : "none",
                  }}
                >
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 mc-text-h2 font-gravity max-w-2xl px-4">
                    {slide.title}
                  </h2>
                  <p className="text-base sm:text-lg md:text-xl text-white leading-relaxed font-medium mc-text-body max-w-md px-4">
                    {slide.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 transform -translate-x-1/2 w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] lg:w-[calc(100%-4rem)] max-w-md">
              <Button variant="primary" textColor="text-black w-full">
                {t("buttons.getStarted")}
              </Button>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 bg-amethyst flex items-center justify-center pt-8 sm:pt-12 lg:pt-24 pb-6 sm:pb-8 lg:pb-12 px-4 sm:px-6 md:px-8 relative overflow-hidden bg-grid-pattern bg-grid-pattern-white bg-fixed order-1 lg:order-2">
          <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-2xl h-full flex items-center justify-center">
            {slides.map((slide, idx) => (
              <div
                key={idx}
                className="absolute inset-0 flex items-center justify-center transition-opacity duration-700"
                style={{
                  opacity: idx === activeSlide ? 1 : 0,
                  pointerEvents: idx === activeSlide ? "auto" : "none",
                }}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  className="h-auto max-h-[40vh] sm:max-h-[50vh] lg:max-h-[80vh] w-[60%] sm:w-[55%] lg:w-[47.8%] rounded-t-3xl lg:rounded-t-4xl object-contain"
                  playsInline
                  muted
                  loop
                >
                  <source src={slide.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ height: `calc(${slides.length} * 100vh)` }} />

      <div className="w-full h-screen bg-linear-to-br from-slate-900 to-slate-800 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            {t("nextSection.title")}
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            {t("nextSection.description")}
          </p>
        </div>
      </div>
    </div>
  );
}
