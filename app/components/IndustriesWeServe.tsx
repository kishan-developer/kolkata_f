"use client";

import { motion } from "framer-motion";

export default function IndustriesWeServe() {
  const industries = [
    "Real Estate & Housing",
    "Healthcare & Clinics",
    "Education & Coaching",
    "Restaurants & Food Brands",
    "Fashion & Retail",
    "IT & Startups",
    "Legal & Finance",
    "Wedding & Events",
    "Manufacturing & B2B",
    "Salons & Beauty",
  ];

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

         {/* Section Label */}
        <p className="text-sm tracking-widest text-gray-500 mb-3">
         
        </p>

        {/* Section Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="uppercase tracking-wider text-sm text-yellow-700 font-semibold mb-2"
        >
           INDUSTRIES WE SERVE
        </motion.p>
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl md:text-4xl font-bold mb-4 text-gray-900"
        >
          Built for Every Kolkata Business.
        </motion.h2>

        {/* Sub-heading */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="text-gray-700 text-md md:text-lg mb-12 max-w-3xl"
        >
          From New Town startups to Alipore institutions — we've grown them all.
        </motion.p>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {industries.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="p-6 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-900 font-medium text-md md:text-lg leading-relaxed">
                {item}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}