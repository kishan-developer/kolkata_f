import React from "react";
import Image from "next/image";

export default function TestimonialsAndCTA() {
  const testimonials = [
    {
      text: "Media FleetBlue transformed our Instagram presence in just 60 days. We went from 300 followers to 4,200 — and our store footfall doubled.",
      name: "Aditi Sharma",
      business: "Gariahat Boutique",
      photo: "/testimonials/aditi.svg",
      rating: 5,
    },
    {
      text: "Our clinic now ranks #1 on Google for 'best dermatologist in Salt Lake.' The team understood exactly what Kolkata patients search for.",
      name: "Dr. R. Sen",
      business: "Salt Lake Skin Clinic",
      photo: "/testimonials/sen.svg",
      rating: 5,
    },
    {
      text: "Their ad campaigns helped us get consistent leads every single week. Best ROI we’ve ever seen from a Kolkata agency.",
      name: "Rohit Agarwal",
      business: "Park Street Furniture",
      photo: "/testimonials/rohit.svg",
      rating: 5,
    },

  ];

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: testimonials.map((t, index) => ({
      "@type": "Review",
      reviewBody: t.text,
      author: { "@type": "Person", name: t.name },
      itemReviewed: { "@type": "LocalBusiness", name: t.business },
      reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 },
      position: index + 1,
    })),
  };

  return (
    <section className="w-full py-10 md:py-20 px-2 bg-gray-50 text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />

      <div className="max-w-6xl mx-auto">

        {/* Testimonials Header */}
        <h2 className="text-2xl md:text-4xl font-semibold mb-5 md:mb-12">
          What Our Kolkata Clients Say
        </h2>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <Image
                  src={t.photo}
                  alt={t.name}
                  width={60}
                  height={60}
                  className="rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-medium">{t.name}</h3>
                  <p className="text-gray-600 text-sm">{t.business}</p>
                </div>
              </div>

              <p className="text-gray-700 text-base leading-relaxed mb-4">
                “{t.text}”
              </p>

              <div className="text-yellow-500 text-sm">
                {"★".repeat(t.rating)}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        {/* <div className="bg-white p-12 rounded-2xl shadow-md border border-gray-200 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Ready to Grow Your Business in Kolkata?
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Book a free 30-minute strategy call. No pitch, no pressure — just an
            honest conversation about what's holding your brand back online and
            what we can do about it.
          </p>

          <a
            href="/contact" // or Calendly link
            className="inline-block bg-black text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-gray-800 transition"
          >
            Book Free Strategy Call
          </a>
        </div> */}
      </div>
    </section>
  );
}