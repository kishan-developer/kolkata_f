"use client";

import { motion } from "framer-motion";

export default function CaseStudies() {
  const cases = [
    {
      title: "Salt Lake Skin Clinic",
      challenge:
        "Zero online visibility, relying entirely on word of mouth",
      work:
        "Local SEO + Google My Business optimisation + Instagram content",
      results: [
        "Ranked #1 on Google for 'dermatologist Salt Lake' in 4 months",
        "3x increase in appointment bookings from online leads",
      ],
      tags: ["SEO", "Local Marketing", "Healthcare"],
    },
    {
      title: "New Town Fashion Boutique",
      challenge:
        "Instagram account with 400 followers, zero online sales",
      work:
        "Reels strategy + personal branding for the founder + Meta Ads",
      results: [
        "8,200 followers in 5 months — 40% of sales now from Instagram",
        "Featured in 2 Kolkata fashion influencer posts (organic)",
      ],
      tags: ["Social Media", "Personal Branding", "Fashion"],
    },
    {
      title: "Rajarhat IT Startup",
      challenge:
        "No website, no digital presence, no lead generation system",
      work:
        "Full website build + SEO + LinkedIn personal brand for founder",
      results: [
        "120+ qualified B2B leads in first 3 months",
        "Founder's LinkedIn grew from 200 to 3,400 followers",
      ],
      tags: ["Website", "SEO", "Personal Branding", "B2B"],
    },
  ];

  return (
    <section className="w-full py-10 md:py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-2 md:px-6">

        {/* Section Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="uppercase tracking-wider text-sm text-yellow-700 font-semibold mb-2"
        >
          CASE STUDIES / RESULTS
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl md:text-4xl font-bold mb-12 text-gray-900"
        >
          Results We Have Delivered for Kolkata Brands.
        </motion.h2>

        {/* Case Study Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white p-4 md:p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {`Case Study ${index + 1} — ${item.title}`}
              </h3>

              <div className="mb-4">
                <p className="text-gray-700 font-semibold mb-1">Challenge:</p>
                <p className="text-gray-600">{item.challenge}</p>
              </div>

              <div className="mb-4">
                <p className="text-gray-700 font-semibold mb-1">What We Did:</p>
                <p className="text-gray-600">{item.work}</p>
              </div>

              <div className="mb-4">
                <p className="text-gray-700 font-semibold mb-2">Results:</p>
                <ul className="space-y-1">
                  {item.results.map((r, i) => (
                    <li key={i} className="text-gray-600">• {r}</li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {item.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}