"use client";

import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const points = [
    "We understand Kolkata's market — its culture, its neighbourhoods, and its buyers",
    "Every account gets a dedicated manager — no unanswered messages, no chasing",
    "We are performance-first — every rupee of your budget is tracked and justified",
    "Transparent monthly reports you can actually read and understand",
    "We serve businesses from Gariahat boutiques to Sector V tech startups",
    "Google, Meta & HubSpot certified professionals on your account",
    "Bengali + English content capability — we speak your audience's language",
  ];

  return (
    <section className="w-full py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-2 md:px-6">

         
        {/* Section Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="uppercase tracking-wider text-sm text-yellow-700 font-semibold mb-2"
        >
           Why Choose Media FleetBlue?
        </motion.p>
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl md:text-4xl font-bold mb-6 text-gray-900"
        >
          We Don't Just Run Campaigns. We Build Businesses.
        </motion.h2>

        {/* Sub-heading */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-gray-700 text-lg mb-10 max-w-3xl"
        >
          Here is what makes Media FleetBlue different from every other agency in Kolkata:
        </motion.p>

        {/* Points */}
        <div className="grid md:grid-cols-2 gap-6">
          {points.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="p-6 bg-white rounded-2xl shadow-sm border border-gray-200"
            >
              <p className="text-gray-900 font-medium leading-relaxed">
                {item}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}