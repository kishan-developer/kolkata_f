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

const whyChooseUs = [
  "Taught by active practitioners — not textbook trainers",
  "100% practical curriculum — live campaigns, real tools, real results",
  "Kolkata-specific case studies and local market examples",
  "Small batch sizes — personalised attention for every student",
  "Placement support and freelance guidance included",
  "Certification upon completion",
  "Post-course community access — stay connected, keep learning",
  "Online + offline options available across Kolkata",
];

const courses = [
  {
    id: "digital-marketing-masterclass",
    title: "Digital Marketing Masterclass",
    duration: "3 Months",
    tag: "Flagship",
    description:
      "Our flagship course. Everything from SEO to paid ads, social media to analytics — in one complete programme.",
    features: [
      "SEO & Google Search",
      "Social Media Marketing (Instagram, Facebook, LinkedIn)",
      "Google Ads & Meta Ads",
      "Content Marketing & Blogging",
      "Email & WhatsApp Marketing",
      "Personal Branding for Professionals",
      "Analytics & Reporting",
      "Live Campaign Projects",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: "from-zinc-800 to-zinc-600",
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing Course",
    duration: "4 Weeks",
    tag: "Popular",
    description:
      "Perfect for entrepreneurs, homemakers, and professionals wanting to master social media.",
    features: [
      "Instagram strategy & Reels",
      "Facebook pages and groups",
      "Content calendar creation",
      "Designing with Canva",
      "Hashtag and caption strategy",
      "Basic Meta Ads",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
      </svg>
    ),
    color: "from-zinc-700 to-zinc-500",
  },
  {
    id: "personal-branding-workshop",
    title: "Personal Branding Workshop",
    duration: "1 Day / Weekend",
    tag: "Intensive",
    description:
      "A hands-on intensive for professionals, founders, and executives who want to build their online presence fast.",
    features: [
      "Define your personal brand positioning",
      "LinkedIn profile transformation",
      "Content strategy for your niche",
      "Personal branding on Instagram",
      "How to pitch yourself to media and events",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    color: "from-zinc-600 to-zinc-400",
  },
  {
    id: "seo-masterclass",
    title: "SEO Masterclass",
    duration: "6 Weeks",
    tag: "High Demand",
    description:
      "Deep-dive into SEO for students and business owners who want to rank on Google without paying for ads.",
    features: [
      "Keyword research tools",
      "On-page and technical SEO",
      "Local SEO for Kolkata businesses",
      "Link building strategies",
      "Google Search Console & Analytics",
      "Live website audit project",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    color: "from-zinc-800 to-zinc-600",
  },
  {
    id: "1-on-1-mentorship",
    title: "1-on-1 Mentorship",
    duration: "Customised",
    tag: "Exclusive",
    description:
      "For founders, consultants, and senior professionals who want personalised guidance directly from Tulika.",
    features: [
      "Customised curriculum based on your goals",
      "Weekly 1:1 sessions",
      "Strategy reviews and feedback",
      "Access via Zoom or in-person in Kolkata",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    color: "from-zinc-700 to-zinc-500",
  },
];

const studentResults = [
  {
    name: "Riya from Jadavpur",
    result: "Completed the 3-month course → landed a ₹35k/month digital marketing job in 60 days",
  },
  {
    name: "Amitava from Howrah",
    result: "Started freelancing during the course → earning ₹40k+/month in 4 months",
  },
  {
    name: "Sunita, homemaker",
    result: "Learned social media marketing → now manages 3 client accounts from home",
  },
  {
    name: "Debashish, business owner",
    result: "Took the SEO masterclass → his restaurant now ranks #1 in Tollygunge",
  },
];

export default function CoursesPage() {
  return (
    <main className="w-full pt-20 md:pt-2 bg-white text-black">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 px-6 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-zinc-800 text-zinc-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Learn With Us
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Learn Digital Marketing in Kolkata.
            </h1>
            <p className="text-xl md:text-3xl text-zinc-300 mb-4 font-medium">
              From the Experts Who Actually Do It.
            </p>
            <p className="text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed mb-8">
              Our courses are not theory classes. They are practical, result-oriented training programmes designed by marketers who run real campaigns for real Kolkata businesses every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#courses"
                className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-zinc-200 transition-all"
              >
                Explore Courses
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-zinc-600 text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all"
              >
                Talk to an Advisor
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Learn With Us */}
      <section className="w-full py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
              Why Our Students Choose Media FleetBlue Over Big Institutes.
            </h2>
            <p className="text-xl text-zinc-600 text-center mb-12 max-w-3xl mx-auto">
              Practical training by practitioners who run campaigns every single day.
            </p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-6"
            >
              {whyChooseUs.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200 flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center flex-shrink-0 text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-zinc-700 font-medium leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid */}
      <section id="courses" className="w-full py-20 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Courses Available in Kolkata.
            </h2>
            <p className="text-xl text-zinc-600 max-w-3xl mx-auto">
              Choose a programme that matches your goals — from beginners to professionals.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {courses.map((course, index) => (
              <motion.div
                key={course.id}
                variants={itemVariants}
                className="group bg-white rounded-3xl p-6 border border-zinc-200 hover:border-zinc-400 transition-all duration-300 hover:shadow-xl relative overflow-hidden"
              >
                {course.tag && (
                  <div className="absolute top-4 right-4 bg-black text-white text-xs font-bold px-3 py-1 rounded-full">
                    {course.tag}
                  </div>
                )}

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.color} text-white flex items-center justify-center mb-5`}>
                  {course.icon}
                </div>

                {/* Duration */}
                <div className="text-xs font-medium bg-zinc-100 border border-zinc-200 px-2 py-1 rounded-lg text-zinc-600 inline-block mb-3">
                  {course.duration}
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                <p className="text-zinc-600 text-sm mb-4">{course.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {course.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-zinc-700">
                      <svg className="w-4 h-4 text-black mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={`/contact?course=${course.id}`}
                  className="block w-full text-center bg-black text-white py-3 rounded-full font-bold hover:bg-zinc-800 transition-all"
                >
                  Enquire Now
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Student Results */}
      <section className="w-full py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Students Have Achieved.
            </h2>
            <p className="text-xl text-zinc-600 max-w-3xl mx-auto">
              Real results from real students who trained with us.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {studentResults.map((s, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200 flex items-start gap-4"
              >
                <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center flex-shrink-0 text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold mb-1">{s.name}</div>
                  <p className="text-zinc-600 text-sm leading-relaxed">{s.result}</p>
                </div>
              </motion.div>
            ))}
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Your Career in Digital Marketing Starts Here.
            </h2>
            <p className="text-xl text-zinc-300 mb-8 max-w-3xl mx-auto">
              Join hundreds of Kolkata professionals who have already made the switch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-zinc-200 transition-all"
              >
                Enrol Today
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-zinc-600 text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all"
              >
                Talk to an Advisor
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
