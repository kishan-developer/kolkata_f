
"use client";

// components/WhatWeDo.tsx
import { motion } from "framer-motion";

export default function WhatWeDo_New() {
  return (
    <section className="w-full py-10 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-2 md:px-6 ">
        
        {/* Section Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="uppercase tracking-wider text-sm text-yellow-700 font-semibold mb-2"
        >
           OUR EXPERTISE
        </motion.p>

        {/* Heading */}
        <h2 className="text-2xl md:text-4xl font-semibold text-gray-900 leading-snug">
          Digital Marketing. Personal Branding. Real Growth.
        </h2>
        <p className="text-md md:text-lg text-gray-600 mt-3 max-w-2xl">
          Everything your Kolkata business needs to dominate online — under one
          roof.
        </p>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">

          {/* Column 1 — Grow */}
          <div className="border border-gray-400 rounded-[1rem] p-5 hover:bg-red-500 hover:text-white text-gray-900 transition">
            <h3 className="text-xl font-semibold mb-4">Grow</h3>
            <ul className="space-y-2 ">
              <li>Search Engine Optimisation (SEO)</li>
              <li>Google Ads & PPC</li>
              <li>Performance Marketing</li>
              <li>WhatsApp Marketing</li>
              <li>Email Marketing</li>
            </ul>
            <button className="mt-4 bg-purple-600 text-white hover:bg-purple-700 text-sm font-medium py-2 px-4 rounded-md transition">
                Read More
              </button>
          </div>

          {/* Column 2 — Build */}
          <div className="border border-gray-400 rounded-[1rem] p-5  hover:text-white text-gray-900 hover:bg-blue-600 transition">
            <h3 className="text-xl font-semibold  mb-4">Build</h3>
            <ul className="space-y-2 ">
              <li>Website Development</li>
              <li>eCommerce Development</li>
              <li>Landing Page Design</li>
              <li>UI/UX Design</li>
              <li>Mobile-First Websites</li>
            </ul>
            <button className="mt-4 bg-purple-600 text-white hover:bg-purple-700 text-sm font-medium py-2 px-4 rounded-md transition">
                Read More
              </button>

          </div>

          {/* Column 3 — Brand */}
          <div className="border border-gray-400 rounded-[1rem] p-5  hover:text-white text-gray-900 hover:bg-purple-600 transition">
            <h3 className="text-xl font-semibold  mb-4">Brand</h3>
            <ul className="space-y-2">
              <li>Social Media Marketing</li>
              <li>Personal Branding</li>
              <li>Influencer Marketing</li>
              <li>Content Creation</li>
              <li>Brand Identity & Logo</li>
            </ul>

              <button className="mt-4 bg-purple-600 text-white hover:bg-purple-700 text-sm font-medium py-2 px-4 rounded-md transition">
                Read More
              </button>
          </div>

        </div>
      </div>
    </section>
  );
}