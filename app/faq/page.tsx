"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface Category {
  title: string;
  faqs: FAQItem[];
}

const categories: Category[] = [
  {
    title: "About Our Agency",
    faqs: [
      {
        question: "How is Media FleetBlue different from other digital marketing agencies in Kolkata?",
        answer:
          "We are not a faceless agency. You work directly with certified professionals — not junior executives managing 40 accounts. We understand Kolkata's market specifically, we create content in both English and Bengali, and we give you transparent monthly reports you can actually understand. Every client has a dedicated account manager and direct access to the founder.",
      },
      {
        question: "Do you work with small businesses in Kolkata or only large companies?",
        answer:
          "We work with businesses of all sizes — from a homemaker starting her first venture in Howrah to established real estate developers in New Town. Our Starter plans are specifically designed to be accessible for small businesses, and we scale with you as you grow.",
      },
      {
        question: "Are you based in Kolkata?",
        answer:
          "Yes. We are physically based in Kolkata and serve clients across Salt Lake, New Town, Park Street, Bhowanipore, Sector V, and all of West Bengal. We also serve clients remotely across India.",
      },
      {
        question: "How do I get started with Media FleetBlue?",
        answer:
          "Book a free 30-minute strategy call. We will understand your business, your goals, and your budget — and recommend exactly what you need. No obligation to hire us after the call.",
      },
    ],
  },
  {
    title: "About Our Services",
    faqs: [
      {
        question: "What digital marketing services do you offer in Kolkata?",
        answer:
          "SEO, Social Media Marketing, Website Development, Google Ads & PPC, Personal Branding, Influencer Marketing, Content Marketing, WhatsApp Marketing, Branding & Design, and Digital Marketing Consultation.",
      },
      {
        question: "Do you create content in Bengali?",
        answer:
          "Yes. We have content creators who write in both English and Bengali — for captions, blogs, WhatsApp broadcasts, and influencer briefs. This is a key advantage for reaching Kolkata's local audience.",
      },
      {
        question: "Can you manage my Google My Business profile?",
        answer:
          "Absolutely. GMB management is one of the most powerful local SEO tools for Kolkata businesses. We handle setup, optimisation, weekly posts, photo updates, review responses, and Q&A management.",
      },
      {
        question: "Do you run Durga Puja and seasonal campaigns?",
        answer:
          "Yes — and we highly recommend planning these 6–8 weeks in advance. Durga Puja, Poila Boishakh, Eid, and Christmas are major revenue opportunities for Kolkata businesses, and our seasonal campaigns are among our most successful deliverables.",
      },
    ],
  },
  {
    title: "About Pricing",
    faqs: [
      {
        question: "How much does digital marketing cost in Kolkata?",
        answer:
          "Our plans start from ₹8,999/month for social media management and ₹12,999 one-time for website development. Consultation starts free. We believe in transparent, no-surprise pricing — everything is listed on our pricing page.",
      },
      {
        question: "Do you have lock-in contracts?",
        answer:
          "No. We work on monthly retainers with a 30-day notice period for social media and ongoing services. We prefer to earn your trust month-on-month, not tie you down.",
      },
      {
        question: "Are there any hidden charges?",
        answer:
          "None. The price we quote is the price you pay, plus GST. Ad spends are either included in the plan (clearly stated) or billed separately at cost with zero markup.",
      },
    ],
  },
  {
    title: "About Personal Branding",
    faqs: [
      {
        question: "What is personal branding and do I need it?",
        answer:
          "Personal branding is how people perceive you online — on LinkedIn, Instagram, Google, and everywhere else. If you are a business owner, consultant, doctor, lawyer, or professional in Kolkata, your personal brand is often your most valuable marketing asset. People buy from people they trust — and a strong personal brand builds that trust at scale.",
      },
      {
        question: "Can you manage my LinkedIn profile?",
        answer:
          "Yes. LinkedIn profile management is one of our most popular personal branding services. We handle everything from profile optimisation to weekly post creation, connection strategy, and outreach for partnerships and speaking opportunities.",
      },
    ],
  },
  {
    title: "About Courses",
    faqs: [
      {
        question: "Who are your digital marketing courses for?",
        answer:
          "Our courses are for anyone who wants to learn digital marketing — students looking for jobs or freelancing, business owners who want to run their own marketing, homemakers exploring a new career, and corporate professionals wanting to upskill. We offer courses in Kolkata both online and in-person.",
      },
      {
        question: "Do I get a certificate after completing the course?",
        answer:
          "Yes. Every student receives a Media FleetBlue certification upon completion. We also guide you through getting industry certifications from Google, Meta, and HubSpot.",
      },
      {
        question: "Do you offer placement assistance after the course?",
        answer:
          "Yes. We provide placement support, freelancing guidance, portfolio building help, and access to our Kolkata client network for internship and project opportunities.",
      },
    ],
  },
];

function AccordionItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="border-b border-zinc-200">
      <button
        onClick={onClick}
        className="flex items-start w-full text-left py-6 gap-4 group"
      >
        <span className="text-xl font-light text-zinc-400 group-hover:text-black transition-colors shrink-0 w-6">
          {isOpen ? "—" : "+"}
        </span>
        <span className="text-base md:text-lg font-semibold text-black leading-snug">
          {question}
        </span>
      </button>
      {isOpen && (
        <div className="pb-6 pl-10">
          <p className="text-zinc-600 leading-relaxed text-base">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQPage() {
  const [openCategory, setOpenCategory] = useState<string | null>(
    "About Our Agency"
  );
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const handleQuestionClick = (key: string) => {
    setOpenQuestion(openQuestion === key ? null : key);
  };

  return (
    <main className="min-h-screen w-full bg-white pt-32 md:pt-40 pb-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        {/* Hero */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-black tracking-tight mb-4">
            Frequently Asked Questions.
          </h1>
          <p className="text-lg md:text-xl text-zinc-500 font-medium">
            Honest answers. No jargon.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.title}
              onClick={() => {
                setOpenCategory(cat.title);
                setOpenQuestion(null);
              }}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all border ${
                openCategory === cat.title
                  ? "bg-black text-white border-black"
                  : "bg-white text-black border-zinc-200 hover:border-zinc-400"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-0">
          {categories
            .find((c) => c.title === openCategory)
            ?.faqs.map((faq, idx) => {
              const key = `${openCategory}-${idx}`;
              return (
                <AccordionItem
                  key={key}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openQuestion === key}
                  onClick={() => handleQuestionClick(key)}
                />
              );
            })}
        </div>
      </div>
    </main>
  );
}
