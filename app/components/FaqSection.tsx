"use client";
import { useState } from "react";

type FAQ = {
  question: string;
  answer: string;
};

type Category = {
  label: string;
  faqs: FAQ[];
};

const categories: Category[] = [
  // -----------------------------------------
  // SEO
  // -----------------------------------------
  {
    label: "SEO",
    faqs: [
      {
        question: "What is SEO and why is it important?",
        answer:
          "SEO improves your website’s visibility on search engines, helping you gain more traffic organically."
      },
      {
        question: "How long does SEO take to show results?",
        answer:
          "Typically 3–6 months depending on your industry, competition, and website structure."
      },
      {
        question: "Do you provide keyword research?",
        answer:
          "Yes, we conduct deep keyword research to target high-intent and profitable search terms."
      },
      {
        question: "Will you optimize on-page SEO?",
        answer:
          "We optimize titles, meta tags, headings, URLs, schema, and content structure."
      },
      {
        question: "Do you offer technical SEO services?",
        answer:
          "Yes, including indexing, crawling improvements, site speed, and mobile optimization."
      },
      {
        question: "Do you build backlinks?",
        answer:
          "We provide high-quality backlinks that follow white-hat SEO guidelines."
      },
      {
        question: "Will you provide SEO reports?",
        answer:
          "Yes, clients receive detailed ranking, traffic, and performance reports every month."
      }
    ]
  },

  // -----------------------------------------
  // Social Media Marketing
  // -----------------------------------------
  {
    label: "Social Media Marketing",
    faqs: [
      {
        question: "Which social media platforms do you manage?",
        answer:
          "We manage Facebook, Instagram, LinkedIn, YouTube, Twitter, and Pinterest."
      },
      {
        question: "Do you create social media content?",
        answer:
          "Yes, including creatives, videos, reels, stories, and branded posts."
      },
      {
        question: "Do you handle social media ads?",
        answer:
          "We run paid campaigns for brand awareness, leads, conversions, and engagement."
      },
      {
        question: "How often do you post on social media?",
        answer:
          "Posting frequency depends on your plan—typically 12–30 posts per month."
      },
      {
        question: "Can you help increase followers?",
        answer:
          "We use organic and paid strategies to grow authentic audience reach."
      },
      {
        question: "Will you manage comments and messages?",
        answer:
          "Yes, we provide community management for engagement and response handling."
      },
      {
        question: "Do you provide monthly analytics?",
        answer:
          "Yes, you’ll receive platform-wise performance reports every month."
      }
    ]
  },

  // -----------------------------------------
  // Website Development
  // -----------------------------------------
  {
    label: "Website Development",
    faqs: [
      {
        question: "What types of websites do you build?",
        answer:
          "We build business websites, e-commerce stores, landing pages, and custom web apps."
      },
      {
        question: "Do you offer mobile responsive design?",
        answer:
          "Yes, every website is optimized for mobile, tablet, and desktop."
      },
      {
        question: "Do you develop in WordPress or custom code?",
        answer:
          "We provide both WordPress and custom-coded solutions using modern frameworks."
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "Most websites take 2–6 weeks depending on features and content."
      },
      {
        question: "Do you provide website maintenance?",
        answer:
          "Yes, we offer monthly support, updates, and security monitoring."
      },
      {
        question: "Will the website be SEO-friendly?",
        answer:
          "Yes, all websites include basic on-page SEO optimization."
      },
      {
        question: "Do you integrate payment gateways?",
        answer:
          "Yes, we integrate Razorpay, PayPal, Stripe, and other gateways."
      }
    ]
  },

  // -----------------------------------------
  // Branding
  // -----------------------------------------
  {
    label: "Branding",
    faqs: [
      {
        question: "What branding services do you offer?",
        answer:
          "Logo design, brand identity, colors, typography, and brand guidelines."
      },
      {
        question: "Do you redesign existing branding?",
        answer:
          "Yes, we refresh old brand identities for modern appeal."
      },
      {
        question: "Do you create brand guidelines?",
        answer:
          "Yes, we deliver complete brand manuals and style systems."
      },
      {
        question: "Do you design marketing materials?",
        answer:
          "Yes, we design brochures, business cards, banners, and social media kits."
      },
      {
        question: "How long does branding take?",
        answer:
          "Branding projects typically take 1–3 weeks."
      },
      {
        question: "Do you provide multiple logo concepts?",
        answer:
          "Yes, we deliver several concepts and support revisions."
      },
      {
        question: "Can you help with brand positioning?",
        answer:
          "Yes, we craft messaging frameworks and brand tone."
      }
    ]
  },

  

  // -----------------------------------------
  // Google My Business
  // -----------------------------------------
  {
    label: "Google My Business",
    faqs: [
      {
        question: "Do you optimize Google My Business listings?",
        answer:
          "Yes, we optimize GMB for ranking in local searches and Google Maps."
      },
      {
        question: "Can you help rank GMB in the top 3?",
        answer:
          "We use local SEO strategies to improve map pack ranking."
      },
      {
        question: "Do you post weekly on GMB?",
        answer:
          "Yes, we publish regular posts, offers, and updates."
      },
      {
        question: "Do you manage reviews?",
        answer:
          "Yes, we help with review replies and reputation management."
      },
      {
        question: "Do you add photos and videos?",
        answer:
          "Yes, we upload high-quality visuals for better engagement."
      },
      {
        question: "Do you track GMB analytics?",
        answer:
          "Yes, we monitor calls, directions, views, and search performance."
      },
      {
        question: "Can you fix suspended GMB listings?",
        answer:
          "Yes, we assist with reactivation and verification issues."
      }
    ]
  },

  // -----------------------------------------
  // WhatsApp Marketing
  // -----------------------------------------
  {
    label: "WhatsApp Marketing",
    faqs: [
      {
        question: "Do you provide WhatsApp bulk messaging?",
        answer:
          "Yes, we provide compliant broadcast messaging for campaigns."
      },
      {
        question: "Do you set up WhatsApp API?",
        answer:
          "Yes, we integrate official WhatsApp Business API for automation."
      },
      {
        question: "Do you create WhatsApp chatbots?",
        answer:
          "Yes, we build automated chat flows for leads and support."
      },
      {
        question: "Can you automate WhatsApp replies?",
        answer:
          "Yes, auto-reply, follow-up, and workflow automation is available."
      },
      {
        question: "Do you design WhatsApp creatives?",
        answer:
          "Yes, we create high-quality images, flyers, and promotional content."
      },
      {
        question: "Do you help with lead generation?",
        answer:
          "Yes, WhatsApp funnels can generate leads effectively."
      },
      {
        question: "Do you share WhatsApp campaign reports?",
        answer:
          "Yes, reports include delivery, clicks, leads, and engagement."
      }
    ]
  }
];

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const currentFaqs = categories[activeCategory].faqs;

  return (
    <section className="w-full px-4 md:px-8 py-16 max-w-6xl mx-auto text-black">
      <h1 className="text-2xl md:text-5xl font-bold mb-10">FAQs</h1>

      {/* Tabs */}
      <div className="flex gap-3 bg-[#f3f3ff] p-2 rounded-full w-fit mb-12 overflow-x-auto">
        {categories.map((c, i) => (
          <button
            key={i}
            onClick={() => {
              setActiveCategory(i);
              setOpenFaq(null);
            }}
            className={`px-6 py-3 whitespace-nowrap rounded-full text-sm transition-all ${
              activeCategory === i
                ? "bg-[#6C5CE7] text-white"
                : "text-black hover:bg-white"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* FAQs */}
      <div className="space-y-2">
        {currentFaqs.map((faq, i) => (
          <div key={i} className="border-b border-gray-300 py-5">
            <button
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              className="flex items-center w-full text-left"
            >
              <span className="mr-4 text-xl">
                {openFaq === i ? "—" : "+"}
              </span>
              <span className="text-lg font-medium">{faq.question}</span>
            </button>

            {openFaq === i && (
              <p className="mt-3 text-gray-600 leading-relaxed">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}