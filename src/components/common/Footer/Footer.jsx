"use client";
import Image from "next/image";
import React, { useState, useCallback } from "react";

const FOOTER_DATA = {
  product: [
    "Instagram",
    "TikTok",
    "WhatsApp",
    "Messenger",
    "Manychat AI",
    "SMS marketing",
    "For eCommerce",
    "Integrations",
    "Pricing",
  ],
  manychat: ["About", "Manifesto", "Careers", "Press", "Privacy & security"],
  partners: [
    "Manychat for agencies",
    "Hire an agency",
    "Join the affiliate program",
  ],
  resources: [
    "Help center",
    "Community",
    "Blog",
    "Chronically online",
    "How to",
    "Video course",
    "Chatbot examples",
  ],
  other: [
    "Status page",
    "Changelog",
    "Privacy settings",
    "Privacy policy",
    "Terms of service",
  ],
};

const SOCIAL_LINKS = [
  {
    url: "https://www.instagram.com/manychat",
    icon: "footer-redesign_instagram.svg",
    label: "instagram-icon",
  },
  {
    url: "https://www.youtube.com/@manychat",
    icon: "footer-redesign_youtube.svg",
    label: "youtube-icon",
  },
  {
    url: "https://www.tiktok.com/@manychat",
    icon: "footer-redesign_tiktok.svg",
    label: "tiktok-icon",
  },
];

const FooterSection = ({ title, items }) => (
  <div>
    <p className="text-xs uppercase tracking-widest opacity-50 font-normal font-cofo-sans-mono mb-4">
      {title}
    </p>
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item}>
          <a
            href="#"
            className="text-sm text-white hover:opacity-70 transition-opacity font-rooftop"
          >
            {item}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const SocialLinks = () => (
  <div className="flex gap-5">
    {SOCIAL_LINKS.map(({ url, icon, label }) => (
      <a
        key={label}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white hover:opacity-70 transition-opacity"
        aria-label={label}
      >
        <Image
          src={`/assets/icons/${icon}`}
          alt={label}
          width={24}
          height={24}
        />
      </a>
    ))}
  </div>
);

const VideoSection = ({ onPlay }) => (
  <div
    className="w-full relative overflow-hidden bg-linear-to-br from-purple-600 via-pink-500 to-purple-600 aspect-video group cursor-pointer"
    onClick={onPlay}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && onPlay()}
  >
    <video
      className="w-full h-full object-cover opacity-80"
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
    >
      <source
        src="https://mccdn.me/martcdn/mc-land/constants/footer/footer-video-short.mp4"
        type="video/mp4"
      />
    </video>

    <button
      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20"
      aria-label="Play video"
    >
      <div className="bg-white/80 hover:bg-white rounded-full p-6 transition-all duration-300">
        <svg
          className="h-8 w-8 text-black ml-1"
          viewBox="0 0 38 34"
          fill="currentColor"
        >
          <path d="M0.59619 0.269062L37.4037 16.788L0.596197 33.7305L0.59619 0.269062Z" />
        </svg>
      </div>
    </button>

    <div className="absolute bottom-4 left-4 text-mint-soft text-xs uppercase tracking-wide">
      © 2025, MANYCHAT, INC.
    </div>
  </div>
);

const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePlayVideo = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <footer className="bg-black text-white border-t border-white/25 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <div className="mb-12">
              <Image
                src="/assets/icons/logo-white-with-text.svg"
                alt="Manychat logo"
                width={181}
                height={32}
                priority
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-12 mb-12">
              <FooterSection title="PRODUCT" items={FOOTER_DATA.product} />
              <FooterSection title="MANYCHAT" items={FOOTER_DATA.manychat} />
              <FooterSection title="PARTNERS" items={FOOTER_DATA.partners} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-12">
              <FooterSection title="RESOURCES" items={FOOTER_DATA.resources} />
              <FooterSection title="OTHER" items={FOOTER_DATA.other} />
              <div>
                <p className="text-xs uppercase tracking-widest opacity-50 font-normal font-cofo-sans-mono mb-4">
                  SOCIAL MEDIA
                </p>
                <SocialLinks />
              </div>
            </div>
          </div>

          <div className="flex items-start">
            <VideoSection onPlay={handlePlayVideo} />
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] rounded-lg overflow-hidden bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black text-white rounded-full p-2 transition-colors duration-200"
              aria-label="Close video"
            >
              ✕
            </button>

            <video
              className="w-full h-full object-contain"
              autoPlay
              controls
              preload="auto"
            >
              <source
                src="https://mccdn.me/martcdn/mc-land/constants/footer/footer-video.mp4"
                type="video/mp4"
              />
            </video>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
