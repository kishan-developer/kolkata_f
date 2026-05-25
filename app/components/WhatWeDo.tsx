"use client";

import { motion } from "framer-motion";

const services = [
  "SEO",
  "Social Media Marketing",
  "Website Development",
  "PPC Advertising",
  "Branding",
  "Content Marketing",
  "Google My Business",
  "WhatsApp Marketing",
];

export default function WhatWeDo() {
  return (
    <section className="w-full py-16 bg-white text-black">
      <div className="max-w-6xl mx-auto px-2 ">
        
       

        {/* Section Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="uppercase tracking-wider text-sm text-yellow-700 font-semibold mb-2"
        >
          What We Do
        </motion.p>

        <h3 className="text-2xl md:text-[70px] font-bold mt-3 max-w-[100%]">
          Digital Marketing Services Built for Kolkata Businesses
        </h3>

        <p className="mt-4 text-gray-600 max-w-3xl text-md md:text-2xl">
          Whether you run a local shop in Gariahat, a startup in Sector V, or a brand in 
          New Town — we build digital strategies that bring real customers to your door. 
          Our Kolkata-focused approach means we understand your market, your audience, 
          and your competition better than anyone.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {services.map((service) => (
            <div
              key={service}
              className="py-3 px-4 border rounded-lg text-center text-gray-800 
                         font-medium hover:bg-gray-900 hover:text-white transition"
            >
              {service}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}