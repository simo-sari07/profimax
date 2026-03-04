"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = [
  {
    tag: "INCLUDED IN EVERY PLAN",
    title: "AI Website Generator",
    image: "https://cs-us.uicdn.net/avif/user_upload/AI-Generator-carpenter-US.png.avif",
    linkText: "Learn more",
  },
  {
    tag: "FAST CONTENT CREATION",
    title: "AI Text Generator and Text Improver",
    image: "https://cs-us.uicdn.net/avif/ionos-core/Visuals/36267-stock-ai-image-generator.jpg.avif",
    linkText: "Learn more",
  },
  {
    tag: "POWERFUL HOSTING",
    title: "WordPress Hosting",
    image: "https://cs-us.uicdn.net/fileadmin/user_upload/wordpress-hosting-us.png",
    linkText: "Learn more",
  },
];

const leftCards = [
  {
    label: "EASE AND FLEXIBILITY",
    title: "Effortlessly edit the layout and content",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect x="4" y="4" width="18" height="18" rx="2" fill="#2B2B7E" opacity="0.15"/>
        <rect x="26" y="4" width="18" height="18" rx="2" fill="#2B2B7E" opacity="0.4"/>
        <rect x="4" y="26" width="18" height="18" rx="2" fill="#2B2B7E" opacity="0.4"/>
        <rect x="26" y="26" width="18" height="18" rx="2" fill="#2B2B7E" opacity="0.15"/>
        <path d="M10 13h6M10 17h4M32 13h6M32 17h4" stroke="#2B2B7E" strokeWidth="2" strokeLinecap="round"/>
        <path d="M10 35h6M10 39h4M32 35h6M32 39h4" stroke="#2B2B7E" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "ECOMMERCE-READY",
    title: "Add an online shop or sell on social media",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect x="8" y="14" width="32" height="26" rx="3" fill="#2B2B7E" opacity="0.15"/>
        <path d="M16 14V12a8 8 0 1116 0v2" stroke="#2B2B7E" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M8 22h32" stroke="#2B2B7E" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="20" cy="32" r="2" fill="#2B2B7E"/>
        <circle cx="28" cy="32" r="2" fill="#2B2B7E"/>
      </svg>
    ),
  },
];

const rightCards = [
  {
    label: "MARKETING TOOLS",
    title: "Easily promote and grow your online business",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect x="4" y="10" width="30" height="22" rx="3" fill="#2B2B7E" opacity="0.15"/>
        <path d="M6 28l8-8 6 6 8-10 8 8" stroke="#2B2B7E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M36 8l4 4-4 4" stroke="#F5A623" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M38 12H28" stroke="#F5A623" strokeWidth="2.5" strokeLinecap="round"/>
        <rect x="8" y="34" width="24" height="4" rx="1" fill="#2B2B7E" opacity="0.3"/>
      </svg>
    ),
  },
  {
    label: "PRESENCE SUITE",
    title: "Keep track of all your website activities",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect x="4" y="8" width="40" height="28" rx="3" fill="#2B2B7E" opacity="0.15"/>
        <rect x="10" y="14" width="12" height="8" rx="1" fill="#2B2B7E" opacity="0.4"/>
        <rect x="26" y="14" width="12" height="3" rx="1" fill="#2B2B7E" opacity="0.3"/>
        <rect x="26" y="19" width="8" height="3" rx="1" fill="#2B2B7E" opacity="0.3"/>
        <rect x="10" y="26" width="28" height="3" rx="1" fill="#2B2B7E" opacity="0.2"/>
        <path d="M20 36v4M28 36v4M16 40h16" stroke="#2B2B7E" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

function ArrowIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={dir === "left" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
      />
    </svg>
  );
}

export default function Features() {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next, isHovered]);

  return (
    <section className="py-16 bg-[#f0f2f5]">
      <div className="max-w-6xl mx-auto px-4">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a4e] text-center mb-10">
          More than just a website
        </h2>

        {/* 3-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr_220px] gap-4 items-stretch">

          {/* LEFT CARDS */}
          <div className="flex flex-col gap-4">
            {leftCards.map((card, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-5 flex flex-col gap-3 shadow-sm border border-gray-100 flex-1 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div>{card.icon}</div>
                <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
                  {card.label}
                </p>
                <p className="text-sm font-bold text-[#1a1a4e] leading-snug">{card.title}</p>
                <a href="#" className="text-sm text-[#2B2B7E] font-semibold flex items-center gap-1 hover:gap-2 transition-all mt-auto">
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            ))}
          </div>

          {/* CENTER SLIDER */}
          <div
            className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer"
            style={{ minHeight: 400 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Slides */}
            {slides.map((slide, i) => (
              <div
                key={i}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  i === current ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
                {/* Dark overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              </div>
            ))}

            {/* Slide text */}
            <div className="absolute bottom-0 left-0 right-0 z-20 p-6">
              <p className="text-[11px] font-bold text-white/80 tracking-widest uppercase mb-1">
                {slides[current].tag}
              </p>
              <h3 className="text-xl font-bold text-white mb-3">{slides[current].title}</h3>
              <a href="#" className="text-sm text-white font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                {slides[current].linkText}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Dots + Arrows */}
            <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
              {/* Dots */}
              <div className="flex items-center gap-1.5 mr-2">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === current ? "bg-white scale-125" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
              {/* Arrow buttons */}
              <button
                onClick={prev}
                className="w-9 h-9 rounded-full border border-white/50 bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
              >
                <ArrowIcon dir="left" />
              </button>
              <button
                onClick={next}
                className="w-9 h-9 rounded-full border border-white/50 bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
              >
                <ArrowIcon dir="right" />
              </button>
            </div>
          </div>

          {/* RIGHT CARDS */}
          <div className="flex flex-col gap-4">
            {rightCards.map((card, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-5 flex flex-col gap-3 shadow-sm border border-gray-100 flex-1 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div>{card.icon}</div>
                <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
                  {card.label}
                </p>
                <p className="text-sm font-bold text-[#1a1a4e] leading-snug">{card.title}</p>
                <a href="#" className="text-sm text-[#2B2B7E] font-semibold flex items-center gap-1 hover:gap-2 transition-all mt-auto">
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}