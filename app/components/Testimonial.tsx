"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";

type Testimonial = {
    name: string;
    role: string;
    image: string;
    text: string;
};

const testimonials: Testimonial[] = [
    {
        name: "Robb Fahrion",
        role: "C.E.O. - FVG",
        image: "/client1.png",
        text: "Team Leo9 works tirelessly to get deliverables to meet all client needs. Their organization should be trusted because they’ve continued to deliver quality over and over again.",
    },
    {
        name: "Ryan Denman",
        role: "Co-Founder - Homsby",
        image: "/client2.png",
        text: "They delivered exactly what we were looking for. One of the few agencies that truly provides end-to-end solutions.",
    },
    {
        name: "Amit Sharma",
        role: "Founder - StartupX",
        image: "/client3.png",
        text: "Professional, fast, and highly reliable team. Great experience working with them.",
    },
];

export default function TestimonialSlider() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const [selectedIndex, setSelectedIndex] = useState(0);

    // Auto slide
    useEffect(() => {
        if (!emblaApi) return;

        const interval = setInterval(() => {
            emblaApi.scrollNext();
        }, 4000);

        return () => clearInterval(interval);
    }, [emblaApi]);

    // Track active slide
    useEffect(() => {
        if (!emblaApi) return;

        const onSelect = () => {
            setSelectedIndex(emblaApi.selectedScrollSnap());
        };

        emblaApi.on("select", onSelect);
        onSelect();
    }, [emblaApi]);

    return (
        <section className="w-full flex justify-center py-16 text-black">
            <div className="w-full max-w-7xl bg-[#f4f4f4] rounded-2xl px-10 md:px-20 py-16 relative">

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-semibold mb-12">
                    What Clients Say
                </h2>

                {/* Slider */}
                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex">
                        {testimonials.map((item, index) => (
                            <div
                                key={index}
                                className="min-w-full grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20"
                            >
                                {/* LEFT */}
                                <div className="flex flex-col items-center text-center">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        width={120}
                                        height={120}
                                        className="rounded-full object-cover"
                                    />
                                    <h3 className="text-xl font-semibold mt-6">
                                        {item.name}
                                    </h3>
                                    <p className="text-gray-600 text-lg">{item.role}</p>
                                </div>

                                {/* RIGHT */}
                                <div className="md:col-span-2">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="text-6xl text-purple-300">“</span>

                                        <div className="flex gap-1">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <span key={i} className="text-xl text-blue-600">
                                                    ★
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <p className="text-xl leading-relaxed">
                                        {item.text}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Arrows */}
                <button
                    onClick={() => emblaApi?.scrollPrev()}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white shadow p-3 rounded-full"
                >
                    ←
                </button>

                <button
                    onClick={() => emblaApi?.scrollNext()}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white shadow p-3 rounded-full"
                >
                    →
                </button>

                {/* Dots */}
                <div className="flex justify-center gap-3 mt-10">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => emblaApi?.scrollTo(i)}
                            className={`w-3 h-3 rounded-full ${i === selectedIndex
                                ? "bg-blue-600"
                                : "bg-purple-300"
                                }`}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}