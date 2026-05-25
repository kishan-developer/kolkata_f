"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const pressReleases = [
  {
    date: "March 15, 2026",
    title: "Media FleetBlue Launches AI-Powered Digital Marketing Suite for Indian SMEs",
    excerpt:
      "New suite of tools brings enterprise-level marketing automation to small and medium businesses across India.",
    tags: ["Product Launch", "AI", "SME"],
  },
  {
    date: "February 28, 2026",
    title: "Media FleetBlue Reports 200% Revenue Growth in FY 2025-26",
    excerpt:
      "The agency attributes growth to expanding service portfolio and strategic partnerships with leading Indian brands.",
    tags: ["Financial", "Growth"],
  },
  {
    date: "January 10, 2026",
    title: "Tulika Arora Named Among Top 50 Digital Marketing Leaders in India",
    excerpt:
      "Founder and CEO recognized for innovative approach to data-driven marketing and client success stories.",
    tags: ["Award", "Leadership"],
  },
];

const mediaMentions = [
  {
    name: "YourStory",
    icon: (
      <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M12 5v6m0 0l3 3m-3-3l-3 3" />
      </svg>
    ),
  },
  {
    name: "Entrepreneur India",
    icon: (
      <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: "Business Standard",
    icon: (
      <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    name: "Inc42",
    icon: (
      <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    name: "Forbes India",
    icon: (
      <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    name: "The Economic Times",
    icon: (
      <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    ),
  },
];

const mediaKit = [
  {
    title: "Company Fact Sheet",
    description: "Key facts, milestones, and company overview.",
    size: "PDF, 2 MB",
  },
  {
    title: "Brand Assets",
    description: "Logos, colour palette, and brand guidelines.",
    size: "ZIP, 15 MB",
  },
  {
    title: "Founder Bio & Headshots",
    description: "Tulika Arora's biography and high-res photos.",
    size: "ZIP, 8 MB",
  },
  {
    title: "Case Studies Compilation",
    description: "Detailed results from 10+ client campaigns.",
    size: "PDF, 5 MB",
  },
];

export default function PRPage() {
  return (
    <main className="w-full pt-20 md:pt-2 bg-white text-black">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 px-6 bg-gradient-to-b from-zinc-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-zinc-100 text-zinc-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Press & Media
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Media FleetBlue in the News.
            </h1>
            <p className="text-xl text-zinc-600 leading-relaxed max-w-3xl mx-auto">
              Press releases, media mentions, and resources for journalists covering India's fastest-growing digital marketing agency.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Media Mentions */}
      <section className="w-full py-16 px-6 bg-black text-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-2">As Seen In</h2>
            <p className="text-zinc-400">Featured coverage from leading publications.</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {mediaMentions.map((pub, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-zinc-900 rounded-2xl p-6 text-center border border-zinc-800 hover:border-zinc-600 transition-all"
              >
                <div className="flex flex-col items-center gap-3">
                  {pub.icon}
                  <div className="font-black text-lg tracking-tight">{pub.name}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="w-full py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              Latest Press Releases.
            </h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              Official announcements and company updates.
            </p>

            <div className="space-y-6">
              {pressReleases.map((pr, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-zinc-50 rounded-3xl p-8 border border-zinc-200 hover:border-zinc-400 hover:shadow-lg transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="text-sm text-zinc-500 font-medium mb-2">{pr.date}</div>
                      <h3 className="text-xl md:text-2xl font-bold mb-3">{pr.title}</h3>
                      <p className="text-zinc-600 mb-4">{pr.excerpt}</p>
                      <div className="flex flex-wrap gap-2">
                        {pr.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-white text-zinc-700 text-sm rounded-full border border-zinc-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link
                      href="#"
                      className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold hover:bg-zinc-800 transition-all flex-shrink-0"
                    >
                      Read Full Release
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Media Kit */}
      <section className="w-full py-20 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              Media Kit & Resources.
            </h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              Download official brand assets and company information for press use.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {mediaKit.map((kit, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-zinc-200 hover:border-zinc-400 hover:shadow-lg transition-all flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{kit.title}</h3>
                    <p className="text-zinc-600 text-sm mb-2">{kit.description}</p>
                    <span className="text-xs text-zinc-500 font-medium">{kit.size}</span>
                  </div>
                  <button className="text-zinc-400 hover:text-black transition-colors flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Press Contact */}
      <section className="w-full py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-zinc-50 rounded-3xl p-8 md:p-12 border border-zinc-200 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Press Inquiries.
            </h2>
            <p className="text-xl text-zinc-600 mb-8 max-w-2xl mx-auto">
              For interview requests, speaking engagements, or media partnerships, reach out to our communications team.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8 text-left">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Email</h3>
                  <p className="text-zinc-600">press@mediafleetblue.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Phone</h3>
                  <p className="text-zinc-600">+91 XXXXX XXXXX</p>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all"
            >
              Contact Us
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
