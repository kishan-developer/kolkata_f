"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function MeetTheFounder() {
    return (
        <section className="w-full py-10 md:py-24 bg-white">
            <div className="max-w-6xl mx-auto px-2 md:px-6 grid md:grid-cols-2 gap-12 items-center">

                {/* Founder Image */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative w-full h-[300px] md:h-[520px] rounded-3xl overflow-hidden shadow-md"
                >
                    <img
                        src="https://media-cdn.cosmofeed.com/profile/my_image1777105630-2026-25-04-08-27-11.png?w=1920&q=75" // replace with actual image path
                        alt="tulika arora founder of media fleetblue kolkata"

                        className="object-cover w-full h-full"
                    />
                </motion.div>

                {/* Founder Content */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Section Label */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                        className="uppercase tracking-wider text-sm text-yellow-700 font-semibold mb-2"
                    >
                        The Face Behind the Agency
                    </motion.p>


                    {/* Name */}
                    <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">
                        Tulika Arora
                    </h2>



                    {/* Title */}
                    <p className="text-gray-700 text-md md:text-lg font-medium mb-6">
                        Founder & Lead Consultant, Media FleetBlue Kolkata
                    </p>

                    {/* Bio */}
                    <p className="text-gray-700 leading-relaxed mb-6">
                        Tulika is a certified digital marketing strategist, personal
                        branding coach, and business consultant with 5+ years of experience
                        helping brands grow online across Kolkata, Varanasi, and Mumbai.
                        She has trained 2,000+ students and worked with 100+ brands — from
                        first-generation entrepreneurs to established businesses.
                    </p>

                    <div className="grid grid-cols-2 gap-6 mb-2">
                        {/* Certified */}
                        <div className="mb-6">
                            <p className="text-gray-800 font-semibold mb-2">Certified:</p>
                            <ul className="text-gray-700 space-y-1">
                                <li>• Google Digital Marketing</li>
                                <li>• Meta Blueprint</li>
                                <li>• HubSpot</li>
                            </ul>
                        </div>

                        {/* Expertise */}
                        <div className="mb-6">
                            <p className="text-gray-800 font-semibold mb-2">Expert in:</p>
                            <ul className="text-gray-700 space-y-1">
                                <li>• SEO</li>
                                <li>• Social Media</li>
                                <li>• Personal Branding</li>
                                <li>• Influencer Strategy</li>
                            </ul>
                        </div>
                    </div>



                    {/* Speaker */}
                    <div className="mb-8">
                        <p className="text-gray-800 font-semibold mb-2">Speaker & Educator:</p>
                        <p className="text-gray-700">
                            Conducts workshops for businesses and students in Kolkata.
                        </p>
                    </div>

                    {/* Social Links */}
                    <div className="flex flex-wrap gap-3">
                        <a
                            href="#"
                            className="px-4 py-2 border border-gray-300 rounded-full text-gray-800 hover:text-white text-sm hover:bg-gray-900 transition"
                        >
                            LinkedIn
                        </a>
                        <a
                            href="#"
                            className="px-4 py-2 border border-gray-300 rounded-full text-gray-800 hover:text-white text-sm hover:bg-gray-900 transition"
                        >
                            Instagram
                        </a>
                        <a
                            href="#"
                            className="px-4 py-2 border border-gray-300 rounded-full text-gray-800 hover:text-white text-sm hover:bg-gray-900 transition"
                        >
                            YouTube
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}