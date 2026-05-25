"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const servicesData = {
  seo: {
    title: "SEO Services",
    headline: "Rank on Page 1 of Google for keywords your Kolkata customers are searching every day.",
    description: "Get found by local customers searching for your services. Our Kolkata-focused SEO strategies help businesses dominate local search results.",
    features: [
      "Keyword research & strategy tailored for Kolkata market",
      "On-page SEO optimisation for better rankings",
      "Technical SEO & speed fixes",
      "Local SEO — rank in your neighbourhood",
      "Google My Business management & optimisation",
      "Monthly ranking reports & analytics",
    ],
    benefits: [
      "Increased organic traffic from Kolkata searches",
      "Higher Google rankings for local keywords",
      "More qualified leads finding your business",
      "Better visibility than your competitors",
    ],
    process: [
      { step: 1, title: "Audit", desc: "Comprehensive website & competitor analysis" },
      { step: 2, title: "Strategy", desc: "Custom SEO plan for your Kolkata business" },
      { step: 3, title: "Optimisation", desc: "Technical fixes & content improvements" },
      { step: 4, title: "Content", desc: "Kolkata-focused content creation" },
      { step: 5, title: "Reporting", desc: "Monthly performance tracking" },
    ],
    pricing: "Starting from ₹8,000/month",
    faq: [
      { q: "How long until I see results?", a: "Most clients see improvements within 3-4 months, with significant results at 6 months." },
      { q: "Do you guarantee #1 rankings?", a: "No ethical SEO agency can guarantee #1, but we have a strong track record of first-page results." },
    ],
  },
  "social-media": {
    title: "Social Media Marketing",
    headline: "Build a social media presence that actually generates business — not just likes.",
    description: "Transform your Instagram and Facebook into revenue-generating channels. We create content that resonates with Kolkata audiences.",
    features: [
      "Instagram & Facebook management",
      "Content calendar & strategy planning",
      "Reels & short video production",
      "Story & highlights design",
      "Community management & DM handling",
      "Monthly analytics report & insights",
    ],
    benefits: [
      "Increased brand awareness in Kolkata",
      "Higher engagement rates",
      "Direct sales through social channels",
      "Stronger customer relationships",
    ],
    process: [
      { step: 1, title: "Discovery", desc: "Brand analysis & audience research" },
      { step: 2, title: "Strategy", desc: "Content plan & posting schedule" },
      { step: 3, title: "Creation", desc: "Visual content & copywriting" },
      { step: 4, title: "Management", desc: "Publishing & community engagement" },
      { step: 5, title: "Optimisation", desc: "Performance analysis & improvements" },
    ],
    pricing: "Starting from ₹15,000/month",
    faq: [
      { q: "Which platforms do you manage?", a: "We specialise in Instagram, Facebook, LinkedIn, and Twitter for Kolkata businesses." },
      { q: "How often will you post?", a: "Typically 3-5 posts per week depending on your plan, plus daily stories." },
    ],
  },
  website: {
    title: "Website Development",
    headline: "Professional, fast, mobile-first websites that convert visitors into paying customers.",
    description: "Get a stunning website that works as hard as you do. Our Kolkata development team builds sites that load fast and convert better.",
    features: [
      "Business & portfolio websites",
      "eCommerce & booking integration",
      "WordPress & custom development",
      "SEO-ready from day one",
      "Speed & Core Web Vitals optimised",
      "Post-launch support included",
    ],
    benefits: [
      "Professional online presence",
      "Higher conversion rates",
      "Mobile-friendly design",
      "Better search engine rankings",
    ],
    process: [
      { step: 1, title: "Planning", desc: "Requirements & wireframing" },
      { step: 2, title: "Design", desc: "UI/UX design & approval" },
      { step: 3, title: "Development", desc: "Coding & functionality build" },
      { step: 4, title: "Testing", desc: "Quality assurance & optimisation" },
      { step: 5, title: "Launch", desc: "Deployment & training" },
    ],
    pricing: "Starting from ₹30,000 one-time",
    faq: [
      { q: "How long does it take?", a: "Most websites take 2-4 weeks depending on complexity and requirements." },
      { q: "Do you provide hosting?", a: "We can recommend hosting or manage it for you with our maintenance plans." },
    ],
  },
  ppc: {
    title: "Performance Marketing (PPC)",
    headline: "Put your business in front of Kolkata buyers at the exact moment they are searching.",
    description: "Maximise your ad spend with precision-targeted campaigns. We optimise every rupee for maximum return on investment.",
    features: [
      "Google Search & Display Ads",
      "Meta Ads (Facebook & Instagram)",
      "YouTube Ads",
      "Retargeting & remarketing campaigns",
      "Ad copywriting & creative design",
      "Weekly performance reporting",
    ],
    benefits: [
      "Immediate visibility in search results",
      "Measurable ROI on every campaign",
      "Targeted local customer acquisition",
      "Scalable advertising budget",
    ],
    process: [
      { step: 1, title: "Research", desc: "Keyword & competitor analysis" },
      { step: 2, title: "Setup", desc: "Campaign structure & targeting" },
      { step: 3, title: "Creative", desc: "Ad copy & design creation" },
      { step: 4, title: "Launch", desc: "Campaign activation" },
      { step: 5, title: "Optimise", desc: "Continuous performance tuning" },
    ],
    pricing: "Starting from ₹10,000/month + ad spend",
    faq: [
      { q: "What's the minimum ad spend?", a: "We recommend at least ₹15,000/month in ad spend for meaningful results." },
      { q: "How quickly can we launch?", a: "Campaigns can typically launch within 3-5 business days after approval." },
    ],
  },
  "personal-branding": {
    title: "Personal Branding",
    headline: "Become the name Kolkata trusts in your industry. Build authority. Attract opportunity.",
    description: "Position yourself as the go-to expert in your field. We help Kolkata professionals build influential personal brands.",
    features: [
      "Personal brand strategy & positioning",
      "LinkedIn profile optimisation & growth",
      "Content creation for founders & executives",
      "Thought leadership articles & ghostwriting",
      "Instagram personal brand management",
      "Media & PR outreach for Kolkata professionals",
    ],
    benefits: [
      "Increased industry recognition",
      "Better career opportunities",
      "Higher consulting/speaking fees",
      "Stronger professional network",
    ],
    process: [
      { step: 1, title: "Assessment", desc: "Current brand & goals analysis" },
      { step: 2, title: "Positioning", desc: "Unique value proposition development" },
      { step: 3, title: "Content", desc: "Authority-building content creation" },
      { step: 4, title: "Distribution", desc: "Multi-platform content strategy" },
      { step: 5, title: "Growth", desc: "Network expansion & engagement" },
    ],
    pricing: "Starting from ₹3,000/month",
    faq: [
      { q: "Is this only for executives?", a: "No, we work with founders, consultants, coaches, and any professional looking to build authority." },
      { q: "How long to see results?", a: "Brand awareness grows in 2-3 months, with significant opportunities typically in 4-6 months." },
    ],
  },
  influencer: {
    title: "Influencer Marketing",
    headline: "Connect your brand with the right Kolkata influencers — and reach thousands of real buyers.",
    description: "Leverage the trust influencers have built with their audiences. We connect you with authentic voices in the Kolkata market.",
    features: [
      "Kolkata influencer identification & vetting",
      "Campaign strategy & brief writing",
      "Nano, micro & macro influencer tie-ups",
      "Content collaboration management",
      "Performance tracking & ROI reporting",
      "Bengali content influencer partnerships",
    ],
    benefits: [
      "Access to engaged local audiences",
      "Authentic brand endorsements",
      "Higher conversion rates",
      "Cost-effective reach",
    ],
    process: [
      { step: 1, title: "Discovery", desc: "Influencer research & selection" },
      { step: 2, title: "Outreach", desc: "Negotiation & agreement" },
      { step: 3, title: "Briefing", desc: "Campaign guidelines & expectations" },
      { step: 4, title: "Execution", desc: "Content creation & publishing" },
      { step: 5, title: "Analysis", desc: "Performance measurement & reporting" },
    ],
    pricing: "Custom pricing based on campaign scope",
    faq: [
      { q: "How do you choose influencers?", a: "We analyse engagement rates, audience demographics, content quality, and brand alignment." },
      { q: "What's the typical ROI?", a: "ROI varies by industry, but most campaigns see 3-5x return on influencer spend." },
    ],
  },
  branding: {
    title: "Branding & Design",
    headline: "Build a brand identity that makes your Kolkata business instantly recognisable.",
    description: "Stand out in the crowded Kolkata market with a cohesive brand identity that resonates with your target audience.",
    features: [
      "Logo design & brand kit",
      "Brand guidelines document",
      "Social media templates",
      "Marketing collateral design",
      "Packaging & product design",
      "Pitch deck & presentation design",
    ],
    benefits: [
      "Professional brand image",
      "Consistent visual identity",
      "Stronger brand recall",
      "Competitive differentiation",
    ],
    process: [
      { step: 1, title: "Discovery", desc: "Brand strategy & research" },
      { step: 2, title: "Concept", desc: "Initial design concepts" },
      { step: 3, title: "Refinement", desc: "Feedback & iterations" },
      { step: 4, title: "Finalisation", desc: "Complete brand kit delivery" },
      { step: 5, title: "Guidelines", desc: "Usage rules & templates" },
    ],
    pricing: "Starting from ₹35,000 one-time",
    faq: [
      { q: "What deliverables do I get?", a: "Logo files, brand guidelines, color palette, typography, social templates, and business card designs." },
      { q: "How many revisions included?", a: "Typically 3 rounds of revisions to ensure you're completely satisfied." },
    ],
  },
  content: {
    title: "WhatsApp & Content Marketing",
    headline: "Stay in front of your Kolkata customers 24/7 with content that educates, entertains, and converts.",
    description: "Build lasting relationships with your audience through valuable content delivered through their preferred channels.",
    features: [
      "Blog writing (English & Bengali)",
      "WhatsApp broadcast strategy & content",
      "Email marketing & newsletters",
      "Video script writing",
      "Infographic & carousel creation",
      "Content calendar management",
    ],
    benefits: [
      "Consistent audience engagement",
      "Higher customer retention",
      "Improved brand authority",
      "Direct communication channel",
    ],
    process: [
      { step: 1, title: "Strategy", desc: "Content pillars & calendar planning" },
      { step: 2, title: "Creation", desc: "Multi-format content production" },
      { step: 3, title: "Distribution", desc: "Multi-channel publishing" },
      { step: 4, title: "Engagement", desc: "Community interaction & response" },
      { step: 5, title: "Analysis", desc: "Performance review & optimisation" },
    ],
    pricing: "Starting from ₹8,000/month",
    faq: [
      { q: "Can you write in Bengali?", a: "Yes, we have native Bengali content writers for authentic local content." },
      { q: "How much content per month?", a: "Packages start at 4 blogs + weekly WhatsApp broadcasts, scalable based on needs." },
    ],
  },
};

const allServices = [
  { slug: "seo", title: "SEO Services" },
  { slug: "social-media", title: "Social Media Marketing" },
  { slug: "website", title: "Website Development" },
  { slug: "ppc", title: "Performance Marketing (PPC)" },
  { slug: "personal-branding", title: "Personal Branding" },
  { slug: "influencer", title: "Influencer Marketing" },
  { slug: "branding", title: "Branding & Design" },
  { slug: "content", title: "WhatsApp & Content Marketing" },
];

export default function ServiceClient({ slug }: { slug: string }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const service = servicesData[slug as keyof typeof servicesData];

  if (!service) {
    return (
      <main className="min-h-screen w-full bg-white text-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <p className="text-zinc-600 mb-6">The service you are looking for does not exist.</p>
          <Link href="/services" className="bg-black text-white px-6 py-3 rounded-full font-bold">
            View All Services
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full bg-white text-black ">
      {/* Header with Service Dropdown */}
      {/* <section className="w-full py-2 px-6 border-b border-zinc-200 bg-white sticky top-0 z-40"> */}
      {/* <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          
          <div className="flex items-center gap-4">
            <Link href="/services" className="text-zinc-500 hover:text-black transition-colors text-sm font-medium">
              Services
            </Link>
            <span className="text-zinc-300">/</span>
            
            
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 text-black font-bold hover:bg-zinc-100 px-3 py-2 rounded-lg transition-colors"
              >
                {service.title}
                <svg 
                  className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-zinc-200 rounded-xl shadow-xl py-2 z-50">
                  {allServices.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/service/${s.slug}`}
                      className={`block px-4 py-3 text-sm hover:bg-zinc-50 transition-colors ${
                        s.slug === slug ? "bg-zinc-100 font-semibold" : "text-zinc-700"
                      }`}
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          
          <Link
            href={`/consultation?service=${slug}`}
            className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-zinc-800 transition-all"
          >
            Get Quote
          </Link>
        </div> */}
      {/* </section> */}

      {/* Hero Section */}
      <section className="w-full mt-10 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block bg-zinc-100 text-zinc-600 px-4 py-1 rounded-full text-sm font-medium mb-6">
              Media FleetBlue Service
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {service.title}
            </h1>
            {/* <p className="text-xl md:text-2xl text-zinc-600 leading-relaxed mb-8">
              {service.headline}
            </p> */}
            <p className="text-zinc-500 max-w-2xl mx-auto mb-10">
              {service.description}
            </p>


            <div className="flex justify-center mb-12">
              {/* <video 
                src={`/videos/${slug}.mp4`}
                autoPlay 
                loop 
                muted 
                className="w-full h-[60vh] rounded-2xl shadow-lg border border-zinc-200"
              /> */}

              <iframe className="w-full h-[60vh] rounded-2xl shadow-lg border border-zinc-200" src="https://www.youtube.com/embed/D0UnqGm_miA?si=_-Xo0rYFaJtcYVqU" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"></iframe>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/consultation?service=${slug}`}
                className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all"
              >
                Start Your Project
              </Link>
              <Link
                href="#pricing"
                className="border border-zinc-300 text-black px-8 py-4 rounded-full font-bold hover:bg-zinc-50 transition-all"
              >
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full py-16 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-12 text-center">What's Included</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-zinc-200 hover:shadow-lg transition-all"
                >
                  <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-zinc-700 font-medium">{feature}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="w-full py-16 px-6" id="pricing">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-6">Why Choose This Service?</h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-zinc-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg text-zinc-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-zinc-900 rounded-3xl p-8 text-white"
            >
              <div className="text-sm text-zinc-400 mb-2">Investment</div>
              <div className="text-3xl font-bold mb-4">{service.pricing}</div>
              <p className="text-zinc-400 mb-6">
                Custom packages available based on your specific requirements and goals.
              </p>
              <Link
                href={`/consultation?service=${slug}`}
                className="block w-full bg-white text-black text-center px-6 py-4 rounded-full font-bold hover:bg-zinc-100 transition-all"
              >
                Get Custom Quote
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="w-full py-16 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-12 text-center">Our Process</h2>
            <div className="grid md:grid-cols-5 gap-6">
              {service.process.map((step, idx) => (
                <div key={idx} className="relative">
                  <div className="bg-white rounded-2xl p-6 border border-zinc-200 h-full">
                    <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center font-bold text-lg mb-4">
                      {step.step}
                    </div>
                    <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-zinc-500 text-sm">{step.desc}</p>
                  </div>
                  {idx < service.process.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-zinc-300"></div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {service.faq.map((item, idx) => (
                <div key={idx} className="border border-zinc-200 rounded-2xl overflow-hidden">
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

      {/* Related Services */}
      <section className="w-full py-16 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Other Services You Might Like</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {allServices
              .filter((s) => s.slug !== slug)
              .slice(0, 9)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/service/${s.slug}`}
                  className="bg-white rounded-2xl p-6 border border-zinc-200 hover:border-zinc-400 hover:shadow-lg transition-all group"
                >
                  <h3 className="font-bold text-lg mb-2 group-hover:text-zinc-600 transition-colors">
                    {s.title}
                  </h3>
                  <div className="flex items-center text-sm text-zinc-500 group-hover:text-black transition-colors">
                    Learn more
                    <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </Link>
              ))}
          </div>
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
            <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-zinc-400 mb-8">
              Let's discuss how {service.title} can help grow your Kolkata business.
            </p>
            <Link
              href={`/consultation?service=${slug}`}
              className="inline-block bg-white text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-zinc-100 transition-all"
            >
              Book Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Click outside to close dropdown */}
      {isDropdownOpen && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </main>
  );
}
