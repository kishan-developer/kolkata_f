import React from "react";
import Link from "next/link";

export default function IndustriesAndPlans() {
  const industries = [
    "Real Estate",
    "Healthcare & Clinics",
    "Education & Coaching",
    "Restaurants & Food",
    "Retail & eCommerce",
    "IT & Startups",
    "Fashion & Lifestyle",
    "Legal & Finance",
    "Manufacturing & B2B",
  ];

  const plans = [
    {
      name: "Starter",
      desc: "For small Kolkata businesses getting started with digital marketing.",
      price: "₹",
      features: [
        "Social Media Setup",
        "Basic Content Strategy",
        "Monthly Reporting",
        "Email Support",
      ],
    },
    {
      name: "Growth",
      desc: "Best for growing brands looking for consistent leads.",
      price: "₹₹",
      features: [
        "Multi-Platform Management",
        "Paid Ads Optimization",
        "Lead Tracking Dashboard",
        "Priority Support",
      ],
    },
    {
      name: "Scale",
      desc: "For businesses ready to dominate their category in Kolkata.",
      price: "₹₹₹",
      features: [
        "Advanced Performance Marketing",
        "Conversion Funnel Strategy",
        "Weekly Reports",
        "Dedicated Growth Manager",
      ],
    },
  ];

  return (
    <section className="w-full py-20 bg-white text-black">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section 1 — Industries */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">
          Industries We Serve in Kolkata
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-20">
          {industries.map((item, index) => (
            <div
              key={index}
              className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center text-lg font-medium"
            >
              {item}
            </div>
          ))}
        </div>

        {/* Section 2 — Plans */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          Simple, Transparent Plans for Every Kolkata Business
        </h2>

        <p className="text-lg text-gray-600 max-w-2xl mb-12">
          Whether you are a startup in Rajarhat or an established business in Park
          Street, we have a plan that fits your goals and your budget. No surprises.
          No long-term lock-ins. Just results.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="p-8 border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-gray-600 mb-4">{plan.desc}</p>

              <div className="text-3xl font-semibold mb-6">{plan.price}</div>

              <ul className="space-y-2 mb-8">
                {plan.features.map((f, i) => (
                  <li key={i} className="text-gray-700">
                    • {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/pricing"
                className="block w-full text-center border border-black py-2 rounded-md font-medium hover:bg-black hover:text-white transition"
              >
                View Full Pricing
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}