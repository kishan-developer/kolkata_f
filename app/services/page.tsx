"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ServiceHeader from "./Componets/ServiceHeader";

// pb 
// website 
// performance m 
// inf. 
// smm 
// seo

const services = [
  {
    id: "personal-branding",
    title: "Personal Branding",
    headline: "Become the name Kolkata trusts in your industry. Build authority. Attract opportunity.",
    features: [
      "Personal brand strategy & positioning",
      "LinkedIn profile optimisation & growth",
      "Content creation for founders & executives",
      "Thought leadership articles & ghostwriting",
      "Instagram personal brand management",
      "Media & PR outreach for Kolkata professionals",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    color: "from-zinc-800 to-zinc-600",
  },
  {
    id: "website",
    title: "Website Development",
    headline: "Professional, fast, mobile-first websites that convert visitors into paying customers.",
    features: [
      "Business & portfolio websites",
      "eCommerce & booking integration",
      "WordPress & custom development",
      "SEO-ready from day one",
      "Speed & Core Web Vitals optimised",
      "Post-launch support included",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: "from-zinc-700 to-zinc-500",
  },
  {
    id: "ppc",
    title: "Performance Marketing (PPC Ads)",
    headline: "Put your business in front of Kolkata buyers at the exact moment they are searching.",
    features: [
      "Google Search & Display Ads",
      "Meta Ads (Facebook & Instagram)",
      "YouTube Ads",
      "Retargeting & remarketing campaigns",
      "Ad copywriting & creative",
      "Weekly performance reporting",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    color: "from-zinc-600 to-zinc-400",
  },
 
  {
    id: "influencer",
    title: "Influencer Marketing",
    headline: "Connect your brand with the right Kolkata influencers — and reach thousands of real buyers.",
    features: [
      "Kolkata influencer identification & vetting",
      "Campaign strategy & brief writing",
      "Nano, micro & macro influencer tie-ups",
      "Content collaboration management",
      "Performance tracking & ROI reporting",
      "Bengali content influencer partnerships",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    color: "from-zinc-700 to-zinc-500",
  },
 
   {
    id: "seo",
    title: "SEO Services",
    headline: "Rank on Page 1 of Google for keywords your Kolkata customers are searching every day.",
    features: [
      "Keyword research & strategy",
      "On-page SEO optimisation",
      "Technical SEO & speed fixes",
      "Local SEO — rank in your neighbourhood",
      "Google My Business management",
      "Monthly ranking reports",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    color: "from-zinc-900 to-zinc-700",
  },
  {
    id: "social-media",
    title: "Social Media Marketing",
    headline: "Build a social media presence that actually generates business — not just likes.",
    features: [
      "Instagram & Facebook management",
      "Content calendar & strategy",
      "Reels & short video production",
      "Story & highlights design",
      "Community management & DM handling",
      "Monthly analytics report",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
    color: "from-zinc-800 to-zinc-600",
  },
   {
    id: "branding",
    title: "Branding & Design",
    headline: "Build a brand identity that makes your Kolkata business instantly recognisable.",
    features: [
      "Logo design & brand kit",
      "Brand guidelines document",
      "Social media templates",
      "Marketing collateral design",
      "Packaging & product design",
      "Pitch deck & presentation design",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    color: "from-zinc-600 to-zinc-400",
  },
  {
    id: "content",
    title: "WhatsApp & Content Marketing",
    headline: "Stay in front of your Kolkata customers 24/7 with content that educates, entertains, and converts.",
    features: [
      "Blog writing (English & Bengali)",
      "WhatsApp broadcast strategy & content",
      "Email marketing & newsletters",
      "Video script writing",
      "Infographic & carousel creation",
      "Content calendar management",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    color: "from-zinc-900 to-zinc-700",
  },
   {
    id: "content",
    title: "Google Business Profile & Content Marketing",
    headline: "Stay in front of your Kolkata customers 24/7 with content that educates, entertains, and converts.",
    features: [
      "Blog writing (English & Bengali)",
      "WhatsApp broadcast strategy & content",
      "Email marketing & newsletters",
      "Video script writing",
      "Infographic & carousel creation",
      "Content calendar management",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    color: "from-zinc-900 to-zinc-700",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function ServicesPage() {
  return (
    <main className="w-full pt-20 md:pt-2 bg-white text-black">
      <ServiceHeader />

      {/* Services Grid */}
      <section className="w-full md:py-16 py-8 md:px-6 px-2">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                variants={itemVariants}
                className="group relative bg-zinc-50 rounded-3xl md:p-6 p-2 border border-zinc-200 hover:border-zinc-400 transition-all duration-300 hover:shadow-xl"
              >
                {/* Service Number */}
                <div className="absolute top-6 right-6 text-4xl md:text-6xl font-black text-zinc-200 group-hover:text-zinc-200 transition-colors">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Icon */}
                <div className={`md:w-16 md:h-16 w-12 h-12 rounded-2xl bg-gradient-to-br ${service.color} text-white flex items-center justify-center mb-6`}>
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="md:text-2xl text-xl font-bold mb-3">{service.title}</h3>

                {/* Headline */}
                <p className="text-zinc-600 md:text-lg text-base mb-6 leading-relaxed">
                  {service.headline}
                </p>

                {/* Divider */}
                <div className="w-full h-px bg-zinc-200 mb-6"></div>

                {/* Features List */}
                <ul className="md:space-y-3 space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-zinc-700">
                      <svg className="w-5 h-5 text-black mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <Link
                    href={`/service/${service.id}`}
                    // href={`/services`}
                    className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold hover:bg-zinc-800 transition-all group/btn"
                  >
                    View Details
                    <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <Link
                    href={`/consultation?service=${service.id}`}
                    // href=""
                    className="inline-flex items-center justify-center gap-2 border border-zinc-300 text-black px-6 py-3 rounded-full font-bold hover:bg-zinc-50 transition-all"
                  >
                    Get Quote
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 px-6 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Grow Your Kolkata Business?
            </h2>
            <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
              Whether you are a first-time founder or an established brand — we have the expertise, the team, and the Kolkata-specific knowledge to grow you online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/consultation"
                className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-zinc-100 transition-all"
              >
                Book Free Consultation
              </Link>
              <Link
                href="/pricing"
                className="border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
              >
                View Pricing Plans
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="w-full py-16 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            <div>
              <div className="text-4xl font-black text-black mb-2">100+</div>
              <div className="text-zinc-600">Kolkata Clients</div>
            </div>
            <div>
              <div className="text-4xl font-black text-black mb-2">8+</div>
              <div className="text-zinc-600">Service Categories</div>
            </div>
            <div>
              <div className="text-4xl font-black text-black mb-2">50M+</div>
              <div className="text-zinc-600">Impressions Generated</div>
            </div>
            <div>
              <div className="text-4xl font-black text-black mb-2">4.9★</div>
              <div className="text-zinc-600">Client Rating</div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
