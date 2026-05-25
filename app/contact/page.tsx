"use client";

import { motion } from "framer-motion";
import { useState } from "react";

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

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    phone: "",
    email: "",
    city: "",
    service: "",
    budget: "",
    source: "",
    businessDetails: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Talk to Kolkata's Digital Marketing Experts.
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 mb-4">
              Your First Consultation is Free.
            </p>
            <p className="text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              No sales pitch. No packages pushed before you're ready. Just an honest 30-minute conversation about your business and what digital marketing can realistically do for you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Details Section */}
      <section className="w-full py-16 md:py-24 px-6 bg-zinc-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Reach Media FleetBlue in Kolkata
            </h2>
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-zinc-200 shadow-lg">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Office Address</h3>
                      <p className="text-zinc-600">[Your full Kolkata address with PIN code]</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Phone / WhatsApp</h3>
                      <p className="text-zinc-600">+91 XXXXX XXXXX</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Email</h3>
                      <p className="text-zinc-600">kolkata@mediafleetblue.com</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Working Hours</h3>
                      <p className="text-zinc-600">Monday – Saturday, 10 AM – 6:30 PM IST</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Response Time</h3>
                      <p className="text-zinc-600">We reply within 4 working hours</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section className="w-full py-16 md:py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
              Tell Us About Your Business — We'll Take It From There.
            </h2>
            <p className="text-zinc-600 text-center mb-12">
              Fill out the form below and we'll get back to you within 4 working hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-300 focus:border-black focus:ring-2 focus:ring-black/20 outline-none transition-all"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="businessName" className="block text-sm font-bold mb-2">
                    Business / Brand Name *
                  </label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    required
                    value={formData.businessName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-300 focus:border-black focus:ring-2 focus:ring-black/20 outline-none transition-all"
                    placeholder="Enter your business name"
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold mb-2">
                    Phone Number * (WhatsApp preferred)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-300 focus:border-black focus:ring-2 focus:ring-black/20 outline-none transition-all"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-300 focus:border-black focus:ring-2 focus:ring-black/20 outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label htmlFor="city" className="block text-sm font-bold mb-2">
                  Your City / Area in Kolkata *
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 focus:border-black focus:ring-2 focus:ring-black/20 outline-none transition-all"
                  placeholder="e.g., Salt Lake, Park Street, Howrah"
                />
              </motion.div>

              <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="service" className="block text-sm font-bold mb-2">
                    Service You Need *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-300 focus:border-black focus:ring-2 focus:ring-black/20 outline-none transition-all bg-white"
                  >
                    <option value="">Select a service</option>
                    <option value="SEO">SEO</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Website">Website</option>
                    <option value="Ads">Ads</option>
                    <option value="Personal Branding">Personal Branding</option>
                    <option value="Influencer Marketing">Influencer Marketing</option>
                    <option value="Course">Course</option>
                    <option value="Consultation">Consultation</option>
                    <option value="Not Sure">Not Sure</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="block text-sm font-bold mb-2">
                    Monthly Budget *
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    required
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-300 focus:border-black focus:ring-2 focus:ring-black/20 outline-none transition-all bg-white"
                  >
                    <option value="">Select your budget</option>
                    <option value="Under ₹10k">Under ₹10k</option>
                    <option value="₹10k–25k">₹10k–25k</option>
                    <option value="₹25k–50k">₹25k–50k</option>
                    <option value="₹50k+">₹50k+</option>
                  </select>
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label htmlFor="source" className="block text-sm font-bold mb-2">
                  How Did You Find Us? *
                </label>
                <select
                  id="source"
                  name="source"
                  required
                  value={formData.source}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 focus:border-black focus:ring-2 focus:ring-black/20 outline-none transition-all bg-white"
                >
                  <option value="">Select an option</option>
                  <option value="Google">Google</option>
                  <option value="Instagram">Instagram</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="Facebook">Facebook</option>
                  <option value="Referral">Referral</option>
                  <option value="Tulika Arora's Profile">Tulika Arora's Profile</option>
                  <option value="Other">Other</option>
                </select>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label htmlFor="businessDetails" className="block text-sm font-bold mb-2">
                  Tell Us About Your Business
                </label>
                <textarea
                  id="businessDetails"
                  name="businessDetails"
                  rows={4}
                  value={formData.businessDetails}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 focus:border-black focus:ring-2 focus:ring-black/20 outline-none transition-all resize-none"
                  placeholder="Briefly describe your business, your goals, and any specific challenges you're facing..."
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <button
                  type="submit"
                  className="w-full bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all text-lg"
                >
                  Submit Enquiry
                </button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Areas We Serve Section */}
      <section className="w-full py-16 md:py-24 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
              Digital Marketing Services Across All of Kolkata.
            </h2>
            <p className="text-zinc-600 text-center mb-12 max-w-2xl mx-auto">
              We serve clients across every neighbourhood and district:
            </p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {[
                "Salt Lake (Bidhannagar)",
                "New Town & Rajarhat",
                "Park Street & Esplanade",
                "Bhowanipore & Kalighat",
                "Alipore & Tollygunge",
                "Gariahat & Ballygunge",
                "Jadavpur & Santoshpur",
                "Dum Dum & Barasat",
                "Howrah & Liluah",
                "Sector V IT Hub",
                "Shyambazar & Ultadanga",
                "South Kolkata",
                "North Kolkata",
                "Entire West Bengal — remote digital services available",
              ].map((area, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white rounded-xl p-4 border border-zinc-200 hover:border-black transition-all flex items-center gap-3"
                >
                  <svg className="w-5 h-5 text-black flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm font-medium text-zinc-700">{area}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
