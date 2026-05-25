"use client";

import { motion } from "framer-motion";
import Link from "next/link";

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

const consultationTypes = [
  {
    id: "free-call",
    title: "Free 30-Minute Strategy Call",
    price: "No cost, no obligation",
    ideal: "Businesses not sure where to start",
    features: [
      "Quick audit of your current digital presence",
      "Top 3 priority recommendations for your Kolkata market",
      "Service recommendations if needed",
      "Available via call, Zoom, or WhatsApp",
    ],
    color: "from-zinc-800 to-zinc-600",
    popular: false,
  },
  {
    id: "deep-dive",
    title: "Deep-Dive Business Consultation",
    price: "₹2,999 (redeemable against services)",
    duration: "90 Minutes",
    ideal: "Established businesses wanting a full strategy",
    features: [
      "Full audit: website, SEO, social media, ads, GMB",
      "Competitor analysis in your Kolkata niche",
      "6-month digital marketing roadmap",
      "Priority platform and channel recommendations",
      "Detailed follow-up report sent within 48 hours",
    ],
    color: "from-zinc-700 to-zinc-500",
    popular: true,
  },
  {
    id: "monthly-retainer",
    title: "Monthly Retainer Consultation",
    price: "Custom pricing",
    ideal: "In-house marketing teams or DIY business owners",
    features: [
      "2 x 60-minute strategy sessions per month",
      "Unlimited WhatsApp/email access for quick questions",
      "Monthly review of performance and strategy",
      "Access to Tulika's personal network of Kolkata vendors & partners",
    ],
    color: "from-zinc-600 to-zinc-400",
    popular: false,
  },
  {
    id: "personal-branding",
    title: "1-on-1 Personal Branding Consultation",
    price: "₹1,999",
    duration: "60 minutes",
    ideal: "Founders, professionals, executives",
    features: [
      "Audit your current LinkedIn and Instagram presence",
      "Define your personal brand positioning",
      "Get a 3-month content roadmap",
      "Identify your key audience in Kolkata and beyond",
    ],
    color: "from-zinc-900 to-zinc-700",
    popular: false,
  },
];

const whatYouGet = [
  "We review your current online presence — website, social media, Google rankings",
  "We identify the 3 biggest gaps that are costing you customers right now",
  "We recommend specific, actionable strategies for your Kolkata market",
  "We give you a realistic picture of timelines, costs, and expected results",
  "You get our honest opinion — even if the answer is 'you don't need an agency yet'",
  "You leave with a clear next step, regardless of whether you work with us",
];

const shouldBook = [
  "Your business is not showing up on Google searches in Kolkata",
  "You're spending on ads but not seeing results",
  "You don't know which digital marketing channel to focus on first",
  "Your social media is active but not generating leads",
  "You want to build your personal brand but don't know where to start",
  "You had a bad experience with another agency and want honest advice",
  "You are launching a new business in Kolkata and want to start right",
];

export default function ConsultancyPage() {
  return (
    <main className="w-full pt-20 md:pt-2 bg-white text-black">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 px-6 bg-gradient-to-b from-zinc-50 to-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block bg-zinc-100 text-zinc-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Digital Marketing Consultation
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Stop Guessing. Start Growing.
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-zinc-700 mb-6">
              Book a Digital Marketing Consultation in Kolkata.
            </h2>
            <p className="text-xl text-zinc-600 leading-relaxed mb-10 max-w-3xl mx-auto">
              In one focused session, we will diagnose exactly what is holding your business back online, and give you a clear, practical roadmap to fix it — whether you hire us or not.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all"
            >
              Book Your Consultation
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* What Happens in a Consultation */}
      <section className="w-full py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              Here's Exactly What You Get in Your Consultation.
            </h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              A comprehensive review of your digital presence with actionable insights.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {whatYouGet.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-4 bg-zinc-50 rounded-2xl p-6 border border-zinc-200 hover:border-zinc-300 transition-all"
                >
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-lg text-zinc-700">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="w-full py-20 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              Choose the Consultation That Fits Your Need.
            </h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              Flexible options designed for businesses at every stage.
            </p>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8"
            >
              {consultationTypes.map((consultation, index) => (
                <motion.div
                  key={consultation.id}
                  variants={itemVariants}
                  className={`group relative bg-white rounded-3xl p-8 border-2 ${
                    consultation.popular ? "border-black" : "border-zinc-200"
                  } hover:shadow-xl transition-all`}
                >
                  {consultation.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-1 rounded-full text-xs font-bold">
                      Most Popular
                    </div>
                  )}

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${consultation.color} text-white flex items-center justify-center mb-6`}>
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-2">{consultation.title}</h3>

                  {/* Price */}
                  <div className="text-lg font-semibold text-zinc-600 mb-2">{consultation.price}</div>
                  {consultation.duration && (
                    <div className="text-sm text-zinc-500 mb-4">{consultation.duration}</div>
                  )}

                  {/* Ideal For */}
                  <div className="bg-zinc-50 rounded-xl p-4 mb-6">
                    <div className="text-sm font-semibold text-zinc-500 mb-1">Ideal for:</div>
                    <div className="text-zinc-700">{consultation.ideal}</div>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 mb-8">
                    {consultation.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-zinc-700">
                        <svg className="w-5 h-5 text-black mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Link
                    href="/contact"
                    className={`block w-full text-center px-6 py-4 rounded-full font-bold transition-all ${
                      consultation.popular
                        ? "bg-black text-white hover:bg-zinc-800"
                        : "bg-white border-2 border-zinc-300 text-black hover:bg-zinc-50 hover:border-zinc-400"
                    }`}
                  >
                    Book This Consultation
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Who Should Book */}
      <section className="w-full py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              You Should Book a Consultation If:
            </h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              These are the signs that your business needs expert digital marketing guidance.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {shouldBook.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-4 bg-zinc-50 rounded-2xl p-6 border border-zinc-200 hover:border-zinc-300 transition-all"
                >
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-lg text-zinc-700">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="w-full py-20 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              Real Results for Kolkata Businesses.
            </h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              See how a focused consultation turned into real growth for brands just like yours.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Salt Lake Skin Clinic",
                  challenge: "Zero online visibility, relying entirely on word of mouth",
                  work: "Local SEO + Google My Business optimisation + Instagram content",
                  results: [
                    "Ranked #1 on Google for 'dermatologist Salt Lake' in 4 months",
                    "3x increase in appointment bookings from online leads",
                  ],
                  tags: ["SEO", "Local Marketing", "Healthcare"],
                },
                {
                  title: "New Town Fashion Boutique",
                  challenge: "Instagram account with 400 followers, zero online sales",
                  work: "Reels strategy + personal branding for the founder + Meta Ads",
                  results: [
                    "8,200 followers in 5 months — 40% of sales now from Instagram",
                    "Featured in 2 Kolkata fashion influencer posts (organic)",
                  ],
                  tags: ["Social Media", "Personal Branding", "Fashion"],
                },
                {
                  title: "Rajarhat IT Startup",
                  challenge: "No website, no digital presence, no lead generation system",
                  work: "Full website build + SEO + LinkedIn personal brand for founder",
                  results: [
                    "120+ qualified B2B leads in first 3 months",
                    "Founder's LinkedIn grew from 200 to 3,400 followers",
                  ],
                  tags: ["Website", "SEO", "Personal Branding", "B2B"],
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-3xl p-8 border border-zinc-200 hover:border-zinc-400 hover:shadow-xl transition-all"
                >
                  <h3 className="text-xl font-bold mb-4">
                    {`Case Study ${index + 1} — ${item.title}`}
                  </h3>

                  <div className="mb-4">
                    <p className="text-zinc-800 font-semibold mb-1">Challenge:</p>
                    <p className="text-zinc-600">{item.challenge}</p>
                  </div>

                  <div className="mb-4">
                    <p className="text-zinc-800 font-semibold mb-1">What We Did:</p>
                    <p className="text-zinc-600">{item.work}</p>
                  </div>

                  <div className="mb-4">
                    <p className="text-zinc-800 font-semibold mb-2">Results:</p>
                    <ul className="space-y-1">
                      {item.results.map((r, i) => (
                        <li key={i} className="text-zinc-600 flex items-start gap-2">
                          <span className="text-black mt-0.5">-</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-zinc-100 text-zinc-800 text-sm rounded-full border border-zinc-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Industries We Serve Section */}
      <section className="w-full py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              Industries We Serve.
            </h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              Deep expertise across Kolkata's key business sectors.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[
                "Real Estate",
                "Education",
                "Healthcare",
                "E-commerce",
                "Corporate & Consulting",
                "Startups",
                "Construction & Manufacturing",
                "Finance & Legal",
                "Travel & Hospitality",
              ].map((industry, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-zinc-50 rounded-2xl p-6 text-center border border-zinc-200 hover:border-zinc-400 hover:shadow-lg transition-all group"
                >
                  <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-zinc-800 transition-colors">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="font-bold text-lg text-zinc-900">{industry}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="w-full py-20 px-6 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Clarity on Your Digital Marketing?
            </h2>
            <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
              Book a consultation today and get a clear roadmap to grow your Kolkata business online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-zinc-100 transition-all"
              >
                Book Free Consultation
              </Link>
              <Link
                href="/services"
                className="border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
              >
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
