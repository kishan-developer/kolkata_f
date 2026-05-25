"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Client {
  name: string;
}

export default function ClientSlider({ clients }: { clients: Client[] }) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const speed = 0.6; // Adjust auto-scroll speed

  // Auto-slide
  useEffect(() => {
    let animationFrame: number;

    const scroll = () => {
      if (sliderRef.current) {
        sliderRef.current.scrollLeft += speed;

        // Reset scroll to create seamless infinite loop
        const maxScroll = sliderRef.current.scrollWidth / 2;
        if (sliderRef.current.scrollLeft >= maxScroll) {
          sliderRef.current.scrollLeft = 0;
        }
      }
      animationFrame = requestAnimationFrame(scroll);
    };

    animationFrame = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  // Manual scroll functions
  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft -= 200;
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft += 200;
    }
  };

  return (
    <section className="relative w-full bg-gray-100 py-5 px-8 overflow-hidden text-black">
      {/* Left Button */}
      <button
        onClick={slideLeft}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white shadow p-2 rounded-full z-10"
      >
        <ChevronLeft />
      </button>
 
      {/* Right Button */}
      <button
        onClick={slideRight}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white shadow p-2 rounded-full z-10"
      >
        <ChevronRight />
      </button>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="max-w-7xl mx-auto whitespace-nowrap overflow-x-scroll scrollbar-hide scroll-smooth"
      >
        <div className="flex gap-16 py-10">
          {/* Duplicate logos for seamless infinite loop */}
          {["/Logos/1.png", "/Logos/2.png", "/Logos/3.png", "/Logos/4.png","/Logos/5.png", "/Logos/6.png", "/Logos/7.png", "/Logos/8.png", "/Logos/9.png", "/Logos/10.png"

          ].map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center font-black text-black text-2xl tracking-tighter 
              hover:scale-105 transition-all duration-500 cursor-pointer"
            >
              <img src={client} alt="client_logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}