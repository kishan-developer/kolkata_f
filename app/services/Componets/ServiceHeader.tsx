"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const stats = [
  { number: "300+", label: "Indian Clients" },
  { number: "8+", label: "Global Clients" },
  { number: "5B+", label: "Reach Generated" },
  { number: "4.9★", label: "Client Rating" },
];

const quickServices = [
  { name: "Business Consultation", slug: "business-consultation", desc: "Rank #1 on Google" },
  { name: "Website", slug: "social-media", desc: "Grow followers" },
  { name: "Personal Branding", slug: "website", desc: "Convert visitors" },
  { name: "Performance Marketing", slug: "ppc", desc: "Instant leads" },
];

export default function ServiceHeader() {
  return (
    <section className="w-full bg-white text-black overflow-hidden">
      {/* Main Hero */}
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text Content */} 
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-zinc-100 border border-zinc-200 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium text-zinc-600">Our Services</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Digital Marketing
              <span className="block text-zinc-400">Services Built for</span>
              <span className="block">Digital World Players</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-zinc-600 leading-relaxed mb-8 max-w-xl">
              Whether you are StartUp, Restarter or an established brand — we have the proven strategy, expertise, guidance execution  to grow you online.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/consultation"
                className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all group"
              >
                Get Free Quote
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 border-2 border-zinc-200 text-black px-8 py-4 rounded-full font-bold hover:border-zinc-400 transition-all"
              >
                Explore Services
              </Link>
            </div>

            {/* Trust Bar */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-500">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>No long-term contracts</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>In-Built Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Results in 30 days</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Visual + Quick Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 text-center hover:border-zinc-300 transition-all"
                >
                  <div className="text-3xl md:text-4xl font-black text-black mb-1">{stat.number}</div>
                  <div className="text-sm text-zinc-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Quick Service Links */}
            <div className="bg-black rounded-2xl p-6 text-white">
              <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">
                Popular Services
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {quickServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    // href="#"
                    href={`/service/${svc.slug}`}
                    className="group bg-zinc-900 hover:bg-zinc-800 rounded-xl p-4 transition-all"
                  >
                    <div className="font-bold mb-1 group-hover:text-zinc-300 transition-colors">{svc.name}</div>
                    <div className="text-xs text-zinc-500">{svc.desc}</div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sticky Service Nav */}
      {/* <div id="services" className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-8 overflow-x-auto py-4 scrollbar-hide">
            <span className="text-sm font-semibold text-zinc-400 whitespace-nowrap">Jump to:</span>
            {[
              { name: "SEO", slug: "seo" },
              { name: "Social Media", slug: "social-media" },
              { name: "Websites", slug: "website" },
              { name: "PPC", slug: "ppc" },
              { name: "Personal Branding", slug: "personal-branding" },
              { name: "Influencers", slug: "influencer" },
              { name: "Branding", slug: "branding" },
              { name: "Content", slug: "content" },
            ].map((service) => (
              <Link
                key={service.slug}
                href={`/service/${service.slug}`}
                className="text-sm font-medium text-zinc-600 hover:text-black whitespace-nowrap transition-colors relative group"
              >
                {service.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all"></span>
              </Link>
            ))}
          </div>
        </div>
      </div> */}
    </section>
  );
}