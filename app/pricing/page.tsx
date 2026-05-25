"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const webDevPlans = [
  {
    name: "Starter",
    price: "₹12,999",
    duration: "one-time",
    ideal: "New businesses & personal portfolio sites",
    features: [
      "Up to 5 pages",
      "Mobile-responsive design",
      "Basic on-page SEO",
      "Contact form integration",
      "Google Analytics setup",
      "WhatsApp button",
      "1 revision round",
      "Delivery: 10 working days",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: "₹29,999",
    duration: "one-time",
    ideal: "Growing brands wanting a professional online presence",
    features: [
      "Up to 12 pages",
      "Custom UI/UX design",
      "Full on-page SEO",
      "Blog setup (WordPress)",
      "Google My Business integration",
      "Speed optimisation",
      "Schema markup",
      "3 revision rounds",
      "Delivery: 18 working days",
    ],
    popular: true,
  },
  {
    name: "Scale",
    price: "₹59,999+",
    duration: "one-time",
    ideal: "eCommerce brands & enterprises",
    features: [
      "Unlimited pages",
      "eCommerce / booking system",
      "Advanced SEO + Schema",
      "Payment gateway integration",
      "CRM integration",
      "English + Bengali language support",
      "Unlimited revisions",
      "30 days post-launch support",
      "Delivery: 30 working days",
    ],
    popular: false,
  },
];

const socialMediaPlans = [
  {
    name: "Starter",
    price: "₹8,999",
    duration: "/month",
    ideal: "Local shops, new brands, solo entrepreneurs",
    features: [
      "2 platforms (Instagram + Facebook)",
      "12 posts per month",
      "4 Reels / short videos",
      "Basic graphic design",
      "Caption & hashtag strategy",
      "Monthly performance report",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: "₹18,999",
    duration: "/month",
    ideal: "Businesses that want leads, not just followers",
    features: [
      "3 platforms (Instagram, Facebook, LinkedIn)",
      "20 posts per month",
      "8 Reels / short videos",
      "Meta Ads (₹5,000 ad spend included)",
      "Story & highlights management",
      "Community engagement & DM replies",
      "Bi-weekly strategy call",
      "Detailed monthly analytics report",
    ],
    popular: true,
  },
  {
    name: "Scale",
    price: "₹34,999",
    duration: "/month",
    ideal: "Brands ready to dominate Kolkata online",
    features: [
      "All platforms incl. YouTube & LinkedIn",
      "30+ posts per month",
      "12 Reels + 2 YouTube videos",
      "Meta + Google Ads (₹15,000 included)",
      "Influencer tie-up coordination",
      "WhatsApp broadcast strategy",
      "Weekly strategy calls",
      "Competitor analysis monthly",
      "Priority support — 4hr response",
    ],
    popular: false,
  },
];

const personalBrandingPlans = [
  {
    name: "Personal Brand Starter",
    price: "₹12,999",
    duration: "/month",
    ideal: "Professionals wanting to build LinkedIn presence",
    features: [
      "LinkedIn profile overhaul (one-time setup)",
      "8 LinkedIn posts/month",
      "2 LinkedIn articles/month",
      "Engagement & connection strategy",
      "Monthly growth report",
    ],
    popular: false,
  },
  {
    name: "Personal Brand Pro",
    price: "₹22,999",
    duration: "/month",
    ideal: "Founders & executives wanting full personal brand management",
    features: [
      "LinkedIn + Instagram management",
      "20 posts across platforms",
      "4 long-form articles / ghostwritten pieces",
      "PR & media outreach (Kolkata publications)",
      "Speaking opportunity research",
      "Weekly strategy call with Tulika",
      "Personal brand audit report monthly",
    ],
    popular: true,
  },
];

const consultationPackages = [
  {
    name: "Free Strategy Call",
    price: "₹0",
    duration: "30 minutes",
    ideal: "Anyone unsure where to start",
    features: [
      "Quick website & social audit",
      "Top 3 priority recommendations",
      "No obligation, no pitch",
    ],
    popular: false,
  },
  {
    name: "Deep-Dive Consultation",
    price: "₹2,999",
    duration: "90 minutes",
    ideal: "Established businesses wanting a full strategy",
    features: [
      "Full digital audit",
      "6-month roadmap",
      "Competitor analysis",
      "Detailed follow-up report",
      "Redeemable against any service",
    ],
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <main className="w-full bg-white text-black">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-28 px-6 bg-gradient-to-b from-zinc-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Simple, Transparent Pricing.
            </h1>
            <p className="text-xl md:text-2xl text-zinc-600 mb-4">
              No hidden charges. No lock-in contracts. Just results.
            </p>
            <p className="text-lg text-zinc-500 max-w-2xl mx-auto mb-10">
              Every Kolkata business is different — so we offer plans that flex with your goals and your budget. See what fits, or book a free consultation and we will recommend the right plan for you.
            </p>
            <Link
              href="/consultation"
              className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all"
            >
              Book Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Website Development Plans */}
      <section className="w-full py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">Website Development Plans</h2>
                <p className="text-zinc-500">One-time investment</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {webDevPlans.map((plan, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative rounded-3xl p-6 md:p-8 border ${
                    plan.popular
                      ? "bg-black text-white border-black"
                      : "bg-zinc-50 border-zinc-200"
                  } hover:shadow-xl transition-all`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-1 rounded-full text-xs font-bold">
                      ★ MOST POPULAR
                    </div>
                  )}
                  <div className="text-sm mb-2 opacity-70">{plan.ideal}</div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">{plan.price}</div>
                  <div className="text-sm mb-4 opacity-70">{plan.duration}</div>
                  <div className="font-bold text-lg md:text-xl mb-6">{plan.name}</div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/consultation"
                    className={`block w-full text-center px-6 py-4 rounded-full font-bold transition-all ${
                      plan.popular
                        ? "bg-white text-black hover:bg-zinc-100"
                        : "bg-black text-white hover:bg-zinc-800"
                    }`}
                  >
                    Get Started
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Media Marketing Plans */}
      <section className="w-full py-20 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">Social Media Marketing Plans</h2>
                <p className="text-zinc-500">Monthly retainer</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {socialMediaPlans.map((plan, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative rounded-3xl p-6 md:p-8 border ${
                    plan.popular
                      ? "bg-black text-white border-black"
                      : "bg-white border-zinc-200"
                  } hover:shadow-xl transition-all`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-1 rounded-full text-xs font-bold">
                      ★ MOST POPULAR
                    </div>
                  )}
                  <div className="text-sm mb-2 opacity-70">{plan.ideal}</div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">{plan.price}</div>
                  <div className="text-sm mb-4 opacity-70">{plan.duration}</div>
                  <div className="font-bold text-lg md:text-xl mb-6">{plan.name}</div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/consultation"
                    className={`block w-full text-center px-6 py-4 rounded-full font-bold transition-all ${
                      plan.popular
                        ? "bg-white text-black hover:bg-zinc-100"
                        : "bg-black text-white hover:bg-zinc-800"
                    }`}
                  >
                    Get Started
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Personal Branding Plans */}
      <section className="w-full py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">Personal Branding Plans</h2>
                <p className="text-zinc-500">Monthly</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {personalBrandingPlans.map((plan, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative rounded-3xl p-6 md:p-8 border ${
                    plan.popular
                      ? "bg-black text-white border-black"
                      : "bg-zinc-50 border-zinc-200"
                  } hover:shadow-xl transition-all`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-1 rounded-full text-xs font-bold">
                      ★ MOST POPULAR
                    </div>
                  )}
                  <div className="text-sm mb-2 opacity-70">{plan.ideal}</div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">{plan.price}</div>
                  <div className="text-sm mb-4 opacity-70">{plan.duration}</div>
                  <div className="font-bold text-lg md:text-xl mb-6">{plan.name}</div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/consultation"
                    className={`block w-full text-center px-6 py-4 rounded-full font-bold transition-all ${
                      plan.popular
                        ? "bg-white text-black hover:bg-zinc-100"
                        : "bg-black text-white hover:bg-zinc-800"
                    }`}
                  >
                    Get Started
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Consultation Packages */}
      <section className="w-full py-20 px-6 bg-zinc-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">Consultation Packages</h2>
                <p className="text-zinc-500">One-time sessions</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {consultationPackages.map((plan, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`rounded-3xl p-6 md:p-8 border ${
                    plan.price === "₹0"
                      ? "bg-black text-white border-black"
                      : "bg-white border-zinc-200"
                  } hover:shadow-xl transition-all`}
                >
                  <div className="text-sm mb-2 opacity-70">{plan.ideal}</div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">{plan.price}</div>
                  <div className="text-sm mb-4 opacity-70">{plan.duration}</div>
                  <div className="font-bold text-lg md:text-xl mb-6">{plan.name}</div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/consultation"
                    className={`block w-full text-center px-6 py-4 rounded-full font-bold transition-all ${
                      plan.price === "₹0"
                        ? "bg-white text-black hover:bg-zinc-100"
                        : "bg-black text-white hover:bg-zinc-800"
                    }`}
                  >
                    {plan.price === "₹0" ? "Book Free Call" : "Book Consultation"}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Note */}
      <section className="w-full py-12 px-6 border-t border-zinc-200">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm text-zinc-500">
            All prices exclusive of GST · Custom packages available for healthcare, real estate, and education sectors · Contact us for enterprise pricing
          </p>
        </div>
      </section>
    </main>
  );
}
