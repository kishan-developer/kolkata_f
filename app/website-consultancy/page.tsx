"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const services = [
  {
    title: "Website Strategy & Planning",
    description: "Define your website's purpose and structure before development begins.",
    items: [
      "Requirement analysis",
      "Website structure and sitemap",
      "User journey mapping",
    ],
  },
  {
    title: "UI/UX Consulting",
    description: "Design intuitive user experiences that convert visitors into customers.",
    items: [
      "Wireframes & prototypes",
      "Layout suggestions",
      "Branding and design guidelines",
    ],
  },
  {
    title: "Technical Consultation",
    description: "Choose the right technology stack for scalable, secure websites.",
    items: [
      "Tech stack selection",
      "Hosting & security planning",
      "CMS vs custom development guidance",
    ],
  },
  {
    title: "Website Redesign & Optimization",
    description: "Transform underperforming websites into high-converting assets.",
    items: [
      "Speed optimization",
      "SEO audit recommendations",
      "Conversion rate improvement",
    ],
  },
  {
    title: "E-Commerce Website Consulting",
    description: "Build online stores that drive sales and customer loyalty.",
    items: [
      "Store architecture",
      "Checkout flow planning",
      "Payment gateway setup",
    ],
  },
  {
    title: "SEO & Digital Visibility Consulting",
    description: "Get found by customers searching for your products and services.",
    items: [
      "Keyword strategy",
      "Competitor research",
      "On-page & off-page guidance",
    ],
  },
];

const industries = [
  "Startups",
  "E-commerce sellers",
  "Professional service providers",
  "Real estate",
  "Education & coaching",
  "Healthcare",
  "Local shops & retail",
  "Agencies",
];

const processSteps = [
  { step: 1, title: "Requirement Discussion", desc: "Understand your business goals and target audience" },
  { step: 2, title: "Existing Website Audit", desc: "Analyze current performance and identify gaps" },
  { step: 3, title: "Competitor Research", desc: "Study market leaders and best practices" },
  { step: 4, title: "Strategy Draft", desc: "Create comprehensive website strategy" },
  { step: 5, title: "UI/UX Planning", desc: "Design user flows and interface layouts" },
  { step: 6, title: "Technical Architecture", desc: "Define tech stack and infrastructure" },
  { step: 7, title: "SEO + Content Plan", desc: "Plan content strategy and SEO roadmap" },
  { step: 8, title: "Implementation Guidance", desc: "Support development and post-launch optimization" },
];

const benefits = [
  "Faster, more successful website projects",
  "Reduced costs by avoiding wrong decisions",
  "Clear roadmap for developers/designers",
  "Higher conversion and lead generation",
  "Stronger online visibility",
  "Scalable and future-ready website structure",
];

const pricingPlans = [
  {
    name: "Basic Consultation",
    price: "₹15,000",
    duration: "One-time",
    features: [
      "1-hour strategy call",
      "Basic website review",
      "Recommendations report",
      "Follow-up email support",
    ],
    popular: false,
  },
  {
    name: "Full Website Strategy Plan",
    price: "₹35,000",
    duration: "One-time",
    features: [
      "Detailed website audit",
      "Complete sitemap & structure",
      "UI/UX recommendations",
      "Tech stack guidance",
      "2 strategy calls",
      "Written roadmap document",
    ],
    popular: true,
  },
  {
    name: "Complete Website Audit",
    price: "₹25,000",
    duration: "One-time",
    features: [
      "Comprehensive performance audit",
      "SEO analysis",
      "UX review",
      "Competitor analysis",
      "Prioritized action plan",
      "Video walkthrough",
    ],
    popular: false,
  },
  {
    name: "E-Commerce Strategy + Audit",
    price: "₹50,000",
    duration: "One-time",
    features: [
      "Store performance audit",
      "Conversion funnel analysis",
      "Checkout optimization",
      "Payment gateway review",
      "Product page strategy",
      "3 strategy calls",
      "Implementation roadmap",
    ],
    popular: false,
  },
];

const faqs = [
  {
    q: "What is website consultancy?",
    a: "Website consultancy provides expert guidance on planning, designing, and optimizing your website. We help you make informed decisions about technology, design, user experience, and digital strategy to ensure your website achieves your business goals.",
  },
  {
    q: "Do you also develop websites?",
    a: "We specialize in consultancy and strategy. However, we can connect you with trusted development partners or provide implementation guidance to ensure your website is built according to the strategy we create together.",
  },
  {
    q: "How long does consultation take?",
    a: "Basic consultation takes 1-2 hours. Full strategy planning typically requires 1-2 weeks, including research, analysis, and documentation. We can expedite timelines based on your project urgency.",
  },
  {
    q: "Do you help with redesigning existing websites?",
    a: "Yes! We audit existing websites to identify performance issues, UX problems, and opportunities for improvement. Our redesign recommendations focus on conversion optimization and modern best practices.",
  },
  {
    q: "Will I get a detailed report?",
    a: "Absolutely. All our packages include comprehensive documentation including strategy documents, audit reports, wireframes, and actionable recommendations. You'll receive everything needed to guide your website project.",
  },
];

export default function WebsiteConsultancyPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="w-full bg-white text-black">
      {/* Hero Section */}
      <section className="w-full min-h-screen flex items-center py-20 px-6 bg-gradient-to-b from-zinc-50 to-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-zinc-100 text-zinc-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                Expert Web Strategy
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Build a High-Performing Website with Expert Consultancy
              </h1>
              <p className="text-xl text-zinc-600 leading-relaxed mb-8 max-w-xl">
                Avoid costly mistakes and create a website that actually converts. Get expert guidance on strategy, design, technology, and optimization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/consultation"
                  className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all"
                >
                  Book Free Consultation
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 border-2 border-zinc-200 text-black px-8 py-4 rounded-full font-bold hover:border-zinc-400 transition-all"
                >
                  Get Website Strategy Plan
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-black rounded-3xl p-8 lg:p-12 text-white">
                <div className="text-sm text-zinc-400 mb-4">Our Approach</div>
                <div className="text-3xl font-bold mb-4">Data-Driven Strategy</div>
                <p className="text-zinc-400 mb-6">
                  We combine market research, user psychology, and technical expertise to create websites that deliver measurable results.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Proven methodologies</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Kolkata market expertise</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>ROI-focused solutions</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">What We Do</h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              We provide comprehensive website consultancy services covering every aspect of creating and optimizing your digital presence.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: "📋", title: "Website Planning", desc: "Define structure, goals, and requirements" },
                { icon: "🎨", title: "UI/UX Guidance", desc: "Design intuitive user experiences" },
                { icon: "⚙️", title: "Tech Stack Suggestions", desc: "Choose the right technology" },
                { icon: "📈", title: "Conversion Optimization", desc: "Turn visitors into customers" },
                { icon: "🔍", title: "SEO Planning", desc: "Improve search visibility" },
                { icon: "⚡", title: "Performance Audit", desc: "Optimize speed and efficiency" },
              ].map((item, idx) => (
                <div key={idx} className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200 hover:border-zinc-300 transition-all">
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-zinc-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Consultancy Section */}
      <section className="w-full py-20 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Why Businesses Need Website Consultancy</h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              Avoid common pitfalls and ensure your website delivers real business value.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Poor conversions",
                "Outdated design",
                "Slow website performance",
                "Confusing user journey",
                "Wrong technology decisions",
                "Lack of SEO visibility",
                "Struggle to generate leads online",
              ].map((issue, idx) => (
                <div key={idx} className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-zinc-200">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-lg mb-1">{issue}</p>
                    <p className="text-zinc-500 text-sm">Our consultancy helps you avoid these costly mistakes</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="w-full py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Our Services</h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              Comprehensive consultancy solutions for every aspect of your website.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-zinc-50 rounded-3xl p-8 border border-zinc-200 hover:border-zinc-400 hover:shadow-xl transition-all group"
                >
                  <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-zinc-600 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-zinc-700">
                        <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Target Industries */}
      <section className="w-full py-20 px-6 bg-black text-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Suitable For</h2>
            <p className="text-xl text-zinc-400 text-center mb-12 max-w-3xl mx-auto">
              Our consultancy serves businesses across diverse industries.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {industries.map((industry, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-900 rounded-2xl p-6 text-center border border-zinc-800 hover:border-zinc-600 transition-all"
                >
                  <div className="font-bold text-lg">{industry}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="w-full py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Our Process</h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              A structured approach to ensure successful website outcomes.
            </p>
            <div className="grid md:grid-cols-4 gap-6">
              {processSteps.map((step, idx) => (
                <div key={idx} className="relative">
                  <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200 h-full">
                    <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center font-bold mb-4">
                      {step.step}
                    </div>
                    <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-zinc-500 text-sm">{step.desc}</p>
                  </div>
                  {idx < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-zinc-300"></div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="w-full py-20 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Key Benefits</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-lg text-zinc-700">{benefit}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="w-full py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Pricing</h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              Transparent pricing for all consultancy packages.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pricingPlans.map((plan, idx) => (
                <div
                  key={idx}
                  className={`relative bg-zinc-50 rounded-3xl p-6 border ${
                    plan.popular ? "border-black" : "border-zinc-200"
                  } hover:shadow-xl transition-all`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-1 rounded-full text-xs font-bold">
                      Most Popular
                    </div>
                  )}
                  <div className="text-sm text-zinc-500 mb-2">{plan.duration}</div>
                  <div className="text-2xl font-bold mb-2">{plan.price}</div>
                  <div className="font-bold text-lg mb-4">{plan.name}</div>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-zinc-700">
                        <svg className="w-4 h-4 text-black mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/consultation"
                    className={`block w-full text-center px-4 py-3 rounded-full font-bold transition-all ${
                      plan.popular
                        ? "bg-black text-white hover:bg-zinc-800"
                        : "bg-white border border-zinc-300 text-black hover:bg-zinc-100"
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-20 px-6 bg-zinc-50">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-zinc-50 transition-colors"
                  >
                    <span className="font-semibold text-lg pr-4">{item.q}</span>
                    <svg
                      className={`w-5 h-5 flex-shrink-0 transition-transform ${openFaq === idx ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-6 text-zinc-600">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full py-20 px-6 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Build Your Perfect Website?</h2>
            <p className="text-xl text-zinc-400 mb-10">
              Get expert guidance to create a website that drives real business results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/consultation"
                className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-zinc-100 transition-all"
              >
                Book Free Consultation
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
              >
                Request Website Audit
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-zinc-400">
              <Link href="#" className="hover:text-white transition-colors">
                Download Services Brochure
              </Link>
              <span>•</span>
              <Link href="/consultation" className="hover:text-white transition-colors">
                Schedule Strategy Call
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
