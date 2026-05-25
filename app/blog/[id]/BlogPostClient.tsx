"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

// Blog articles data (same as blog listing page)
const articles = [
  {
    id: 1,
    title: "How Kolkata Businesses Can Use Instagram SEO in 2026",
    excerpt: "Discover the latest Instagram SEO strategies specifically tailored for Kolkata businesses to increase visibility and reach local customers.",
    tableOfContents: [
      { id: "introduction", title: "Introduction" },
      { id: "why-matters", title: "Why Instagram SEO Matters" },
      { id: "strategies", title: "Key Strategies for 2026" },
      { id: "case-study", title: "Case Study: Local Success" },
      { id: "conclusion", title: "Conclusion" },
    ],
    content: `
      <p id="introduction">Instagram SEO has become a critical component for businesses looking to expand their reach in Kolkata's competitive digital landscape. With over 200 million users in India alone, Instagram offers unprecedented opportunities for local businesses to connect with their target audience.</p>
      
      <div class="stat-card"><div class="stat-number">200M+</div><div class="stat-label">Instagram users in India</div></div>
      
      <blockquote class="tweet-quote" data-tweet="Instagram SEO isn't just about algorithms—it's about connecting with your local Kolkata community.">"Instagram SEO isn't just about algorithms—it's about connecting with your local community."</blockquote>
      
      <h2 id="why-matters">Why Instagram SEO Matters for Kolkata Businesses</h2>
      <p>Kolkata's digital ecosystem is rapidly evolving. From traditional businesses in Burrabazar to tech startups in Sector V, everyone is vying for attention.</p>
      
      <div class="related-guide"><strong>Related:</strong> <a href="/blog/2">Best Branding Practices for Kolkata Startups</a></div>
      
      <h2 id="strategies">Key Strategies for 2026</h2>
      <ul>
        <li><strong>Optimize Your Profile:</strong> Use Kolkata-specific keywords in your bio, name, and username</li>
        <li><strong>Local Hashtags:</strong> Combine trending hashtags with local ones like #KolkataBusiness</li>
        <li><strong>Alt Text:</strong> Always add descriptive alt text with local keywords</li>
        <li><strong>Geotagging:</strong> Tag specific Kolkata locations like Park Street, Salt Lake</li>
        <li><strong>Engagement Signals:</strong> Respond to comments quickly to boost algorithm ranking</li>
      </ul>
      
      <div class="stat-card"><div class="stat-number">300%</div><div class="stat-label">Average increase in profile visits</div></div>
      
      <h2 id="case-study">Case Study: Local Success</h2>
      <p>One of our clients, a boutique in Salt Lake, saw a 300% increase in profile visits after implementing these Instagram SEO strategies over 3 months.</p>
      
      <blockquote class="tweet-quote" data-tweet="A Salt Lake boutique saw 300% growth using local Instagram SEO strategies.">"A Salt Lake boutique saw 300% growth in profile visits using these Instagram SEO strategies."</blockquote>
      
      <div class="related-guide"><strong>Case Study:</strong> <a href="/blog/3">How a Park Street Cafe Increased Footfall by 70%</a></div>
      
      <h2 id="conclusion">Conclusion</h2>
      <p>Instagram SEO isn't just about algorithms—it's about connecting with your local community. Start implementing these strategies today.</p>
    `,
    category: "Social Media Trends",
    author: "Media FleetBlue Team",
    authorRole: "Digital Marketing Experts",
    date: "Jan 15, 2026",
    readTime: "5 min read",
    image: "/homepage_images/1080_1.png",
    trending: true,
  },
  {
    id: 2,
    title: "Best Branding Practices for Kolkata Startups",
    excerpt: "Learn how startups in Salt Lake, New Town, and Park Street are building memorable brands that resonate with Kolkata audiences.",
    content: `
      <p>Building a brand in Kolkata requires understanding the unique cultural nuances that define this city. From the intellectual legacy of College Street to the cosmopolitan vibe of Park Street, Kolkata offers a diverse tapestry for startups to weave their brand stories.</p>
      
      <h2>Understanding Kolkata's Brand Landscape</h2>
      <p>Kolkata consumers value authenticity, cultural connection, and intellectual engagement. Unlike other metro cities, Kolkata's audience appreciates subtlety and storytelling over aggressive marketing.</p>
      
      <h2>Essential Branding Elements</h2>
      <ul>
        <li><strong>Cultural Resonance:</strong> Incorporate Bengali cultural elements without being stereotypical</li>
        <li><strong>Local Language:</strong> Use Bengali phrases thoughtfully in your branding</li>
        <li><strong>Visual Identity:</strong> Colors that reflect Kolkata's heritage—terracotta, colonial blues, tropical greens</li>
        <li><strong>Storytelling:</strong> Connect your brand story to Kolkata's rich history of art, literature, and commerce</li>
      </ul>
      
      <h2>Neighborhood-Specific Strategies</h2>
      <p><strong>Salt Lake & New Town:</strong> Focus on modern, tech-savvy branding for the young professional crowd.</p>
      <p><strong>South Kolkata (Gariahat, Jadavpur):</strong> Traditional meets modern approach works best here.</p>
      <p><strong>North Kolkata:</strong> Heritage and tradition-focused branding resonates strongly.</p>
      
      <h2>Success Metrics</h2>
      <p>Track brand recall in your target neighborhoods, social media engagement rates, and customer retention. Kolkata customers are loyal once they connect with your brand values.</p>
    `,
    category: "Branding Strategies",
    author: "Ananya Sen",
    authorRole: "Brand Strategist",
    date: "Jan 12, 2026",
    readTime: "7 min read",
    image: "/homepage_images/1080_1.png",
    trending: true,
  },
  {
    id: 3,
    title: "Case Study: How a Park Street Cafe Increased Footfall by 70%",
    excerpt: "An in-depth look at how strategic local SEO and social media marketing transformed a Park Street cafe's business.",
    content: `
      <p>When Cafe Amici opened its doors on Park Street in early 2024, they faced the challenge that every new F&B business in Kolkata knows too well—standing out in a street filled with iconic establishments. This case study reveals how we helped them achieve a remarkable 70% increase in footfall within just 6 months.</p>
      
      <h2>The Challenge</h2>
      <p>Park Street is Kolkata's food hub, home to legendary restaurants like Peter Cat and Mocambo. Breaking into this competitive market required more than just good food—it needed strategic digital presence.</p>
      
      <ul>
        <li>Zero online presence beyond a basic Instagram account</li>
        <li>No Google My Business listing</li>
        <li>Limited awareness among target demographic (22-35 age group)</li>
        <li>Competing against 50+ established restaurants on the same street</li>
      </ul>
      
      <h2>Our Strategy</h2>
      
      <h3>Phase 1: Foundation (Month 1)</h3>
      <ul>
        <li>Set up and optimized Google My Business with professional photography</li>
        <li>Implemented local SEO with "Park Street cafe" and "Kolkata coffee shop" keywords</li>
        <li>Created location-specific landing pages</li>
      </ul>
      
      <h3>Phase 2: Content & Engagement (Months 2-3)</h3>
      <ul>
        <li>Developed an Instagram content calendar featuring their signature dishes</li>
        <li>Collaborated with 15 Kolkata food influencers</li>
        <li>Launched a "Park Street Stories" campaign highlighting the cafe's connection to the street's heritage</li>
      </ul>
      
      <h3>Phase 3: Performance Marketing (Months 4-6)</h3>
      <ul>
        <li>Targeted Meta ads within 5km radius of Park Street</li>
        <li>Weekend special promotions for young professionals</li>
        <li>User-generated content campaigns with branded hashtag</li>
      </ul>
      
      <h2>The Results</h2>
      <ul>
        <li>70% increase in footfall (from 80 daily customers to 136)</li>
        <li>Ranked #3 on Google for "best cafe Park Street Kolkata"</li>
        <li>4.8★ rating with 200+ reviews on Google</li>
        <li>8,500 Instagram followers (from 200)</li>
        <li>35% of customers discovered the cafe through Instagram</li>
      </ul>
      
      <h2>Key Takeaways</h2>
      <p>Local SEO combined with authentic storytelling creates powerful results. By positioning Cafe Amici as part of Park Street's living history while offering modern aesthetics, we created a brand that Kolkata's young crowd embraced.</p>
    `,
    category: "Case Studies",
    author: "Rahul Banerjee",
    authorRole: "Local SEO Specialist",
    date: "Jan 10, 2026",
    readTime: "8 min read",
    image: "/homepage_images/1080_1.png",
    trending: true,
  },
  {
    id: 4,
    title: "Top 10 Marketing Trends in Kolkata for 2026",
    excerpt: "Stay ahead of the curve with these emerging marketing trends shaping the Kolkata business landscape this year.",
    content: `
      <p>The Kolkata marketing landscape is evolving rapidly. As we move through 2026, businesses need to adapt to new consumer behaviors and technological advancements. Here are the top 10 trends dominating the Kolkata market.</p>
      
      <h2>1. Hyper-Local Influencer Marketing</h2>
      <p>Micro-influencers with 5K-50K followers in specific Kolkata neighborhoods are delivering better ROI than celebrity endorsements. Their authentic connection with local communities drives genuine engagement.</p>
      
      <h2>2. Vernacular Content Boom</h2>
      <p>Bengali-language content is seeing 3x higher engagement rates. Brands that communicate in Bangla are building deeper connections with Kolkata audiences.</p>
      
      <h2>3. WhatsApp Business Automation</h2>
      <p>From order updates to personalized recommendations, WhatsApp has become Kolkata's preferred business communication channel.</p>
      
      <h2>4. Sustainability Messaging</h2>
      <p>Eco-conscious branding resonates strongly with Kolkata's educated consumer base. Green initiatives are no longer optional—they're expected.</p>
      
      <h2>5. Heritage Marketing</h2>
      <p>Brands connecting with Kolkata's cultural heritage—Durga Puja, literature, music—are seeing exceptional brand recall.</p>
      
      <h2>6. Video-First Strategy</h2>
      <p>Short-form video content (Reels, Shorts) dominates. Kolkata businesses investing in video see 2.5x higher engagement.</p>
      
      <h2>7. Community-Driven Commerce</h2>
      <p>Facebook and WhatsApp groups for specific neighborhoods are becoming powerful sales channels.</p>
      
      <h2>8. AI-Powered Personalization</h2>
      <p>From chatbots to personalized email campaigns, AI is transforming how Kolkata businesses engage customers.</p>
      
      <h2>9. Experiential Marketing</h2>
      <p>Pop-ups, workshops, and local events are driving brand loyalty in ways digital alone cannot.</p>
      
      <h2>10. Data Privacy Transparency</h2>
      <p>Kolkata consumers are increasingly privacy-conscious. Transparent data practices build trust.</p>
    `,
    category: "Industry Insights",
    author: "Media FleetBlue Team",
    authorRole: "Market Research",
    date: "Jan 8, 2026",
    readTime: "6 min read",
    image: "/homepage_images/1080_1.png",
    trending: false,
  },
  {
    id: 5,
    title: "How People in Kolkata Shop Online: A Complete Guide",
    excerpt: "Understanding Kolkata's unique e-commerce behavior and how businesses can optimize their digital presence for local buyers.",
    content: `<p>Content coming soon...</p>`,
    category: "Kolkata Business Stories",
    author: "Priya Das",
    authorRole: "Consumer Behavior Analyst",
    date: "Jan 5, 2026",
    readTime: "10 min read",
    image: "/homepage_images/1080_1.png",
    trending: false,
  },
  {
    id: 6,
    title: "Marketing Budget Guide for Kolkata Startups",
    excerpt: "A practical guide to allocating your marketing budget effectively as a new business in Kolkata's competitive market.",
    content: `<p>Content coming soon...</p>`,
    category: "Small Business Growth",
    author: "Arun Sharma",
    authorRole: "Financial Consultant",
    date: "Jan 3, 2026",
    readTime: "5 min read",
    image: "/homepage_images/1080_1.png",
    trending: false,
  },
  {
    id: 7,
    title: "How a Behala Boutique Generated 400 Leads in 30 Days",
    excerpt: "The complete strategy behind a Behala boutique's successful lead generation campaign using Meta ads and Instagram.",
    content: `<p>Content coming soon...</p>`,
    category: "Case Studies",
    author: "Media FleetBlue Team",
    authorRole: "Lead Generation Experts",
    date: "Dec 28, 2025",
    readTime: "6 min read",
    image: "/homepage_images/1080_1.png",
    trending: false,
  },
  {
    id: 8,
    title: "How to Promote Your Restaurant During Durga Puja",
    excerpt: "Maximize your restaurant's visibility during Kolkata's biggest festival with these proven marketing strategies.",
    content: `<p>Content coming soon...</p>`,
    category: "Small Business Growth",
    author: "Sohini Ghosh",
    authorRole: "Festival Marketing Specialist",
    date: "Dec 25, 2025",
    readTime: "4 min read",
    image: "/homepage_images/1080_1.png",
    trending: false,
  },
  {
    id: 9,
    title: "Digital Marketing Workshop Highlights: Kolkata 2025",
    excerpt: "Key takeaways from our recent digital marketing workshop held at Sector V, featuring industry experts and local success stories.",
    content: `<p>Content coming soon...</p>`,
    category: "Event Highlights",
    author: "Media FleetBlue Team",
    authorRole: "Event Coordinators",
    date: "Dec 20, 2025",
    readTime: "5 min read",
    image: "/homepage_images/1080_1.png",
    trending: false,
  },
  {
    id: 10,
    title: "Career Tips for Aspiring Digital Marketers in Kolkata",
    excerpt: "Essential skills, certifications, and networking strategies for students and professionals looking to build a career in digital marketing.",
    content: `<p>Content coming soon...</p>`,
    category: "Student + Career Tips",
    author: "Debashish Roy",
    authorRole: "Career Coach",
    date: "Dec 18, 2025",
    readTime: "7 min read",
    image: "/homepage_images/1080_1.png",
    trending: false,
  },
  {
    id: 11,
    title: "Free Social Media Content Calendar Template",
    excerpt: "Download our customizable content calendar template designed specifically for Kolkata businesses and local events.",
    content: `<p>Content coming soon...</p>`,
    category: "Tools & Resources",
    author: "Media FleetBlue Team",
    authorRole: "Content Strategists",
    date: "Dec 15, 2025",
    readTime: "3 min read",
    image: "/homepage_images/1080_1.png",
    trending: false,
  },
  {
    id: 12,
    title: "How a Kolkata Influencer Grew from 8K to 50K Followers",
    excerpt: "The authentic growth strategy that helped a Kolkata-based lifestyle influencer build a genuine, engaged community.",
    content: `<p>Content coming soon...</p>`,
    category: "Kolkata Business Stories",
    author: "Tania Bose",
    authorRole: "Influencer Marketing Expert",
    date: "Dec 12, 2025",
    readTime: "6 min read",
    image: "/homepage_images/1080_1.png",
    trending: false,
  },
];

// Extract headings from content for TOC
function extractHeadings(content: string) {
  const headings: { id: string; title: string }[] = [];
  const regex = /<h2 id="([^"]+)">([^<]+)<\/h2>/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    headings.push({ id: match[1], title: match[2] });
  }
  return headings;
}

export default function BlogPostClient({ id }: { id: string }) {
  const articleId = Number(id);
  const contentRef = useRef<HTMLDivElement>(null);
  
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [showInlineCTA, setShowInlineCTA] = useState(false);
  const [comments, setComments] = useState([
    { id: 1, name: "Priya Sharma", date: "Jan 16, 2026", text: "Great insights! I implemented the geotagging strategy for my restaurant and already seeing more local engagement." },
    { id: 2, name: "Arjun Das", date: "Jan 15, 2026", text: "The hashtag research section was really helpful. Would love to see more content on Reels SEO." },
  ]);
  const [newComment, setNewComment] = useState({ name: "", email: "", text: "" });
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const article = articles.find((a) => a.id === articleId);
  
  // Get table of contents from article data or extract from content
  const tableOfContents = article?.tableOfContents || (article ? extractHeadings(article.content) : []);
  
  // Get related articles (same category, excluding current)
  const relatedArticles = articles
    .filter((a) => a.category === article?.category && a.id !== articleId)
    .slice(0, 3);
  
  // Fallback to trending if no related
  const suggestions = relatedArticles.length > 0 
    ? relatedArticles 
    : articles.filter((a) => a.trending && a.id !== articleId).slice(0, 3);

  // Scroll tracking for progress bar and active section
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setReadingProgress(Math.min(progress, 100));
      setShowInlineCTA(progress > 25 && progress < 35);
      
      // Update active section based on scroll position
      tableOfContents.forEach((heading) => {
        const element = document.getElementById(heading.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 300) {
            setActiveSection(heading.id);
          }
        }
      });
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tableOfContents]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleTweet = (text: string) => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`;
    window.open(url, "_blank");
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.name && newComment.email && newComment.text) {
      setComments([...comments, { 
        id: Date.now(), 
        name: newComment.name, 
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), 
        text: newComment.text 
      }]);
      setNewComment({ name: "", email: "", text: "" });
      alert("Thank you! Your comment has been submitted for moderation.");
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      alert("Thank you for subscribing! You'll receive weekly Kolkata marketing insights.");
      setNewsletterEmail("");
    }
  };

  if (!article) {
    return (
      <main className="min-h-screen w-full bg-white pt-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-black text-black mb-4">Article Not Found</h1>
          <p className="text-zinc-600 mb-8">The article you&apos;re looking for doesn&apos;t exist.</p>
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold hover:bg-zinc-800 transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full bg-white text-black">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-zinc-100 z-50">
        <div 
          className="h-full bg-black transition-all duration-300"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Floating Sidebar (Desktop Only) */}
      <div className="hidden xl:block fixed right-8 top-1/2 -translate-y-1/2 z-40">
        <div className="bg-white rounded-2xl border border-zinc-200 p-4 shadow-lg space-y-4">
          {/* Progress Percentage */}
          <div className="text-center">
            <span className="text-2xl font-black">{Math.round(readingProgress)}%</span>
            <p className="text-xs text-zinc-500">read</p>
          </div>
          
          {/* Social Share */}
          <div className="flex flex-col gap-2">
            <button 
              onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`, '_blank')}
              className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </button>
            <button 
              onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`, '_blank')}
              className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </button>
            <button 
              onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`, '_blank')}
              className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Inline CTA - Shows at 20-30% scroll */}
      {showInlineCTA && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 bg-black text-white rounded-2xl px-6 py-4 shadow-2xl max-w-md"
        >
          <div className="flex items-center gap-4">
            <div>
              <p className="font-bold text-sm">Want similar results for your business?</p>
              <p className="text-xs text-zinc-300">Book a free consultation</p>
            </div>
            <Link 
              href="/consultation"
              className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-zinc-100 transition-all whitespace-nowrap"
            >
              Book Now
            </Link>
          </div>
        </motion.div>
      )}

      {/* Article Header */}
      <section className="w-full pt-32 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <Link href="/blog" className="hover:text-black transition-colors">Blog</Link>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-black truncate max-w-[200px]">{article.title}</span>
            </div>

            {/* Category */}
            <span className="inline-block px-4 py-1 bg-black text-white text-xs font-bold rounded-full mb-4">
              {article.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-black text-black mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-zinc-200 rounded-full"></div>
                <div>
                  <p className="font-bold text-black text-sm">{article.author}</p>
                  <p className="text-zinc-500 text-xs">{article.authorRole}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-zinc-500">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {article.date}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {article.readTime}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="w-full px-6 mb-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden bg-zinc-100"
          >
            <img 
              src={article.image} 
              alt={article.title}
              className="w-full h-64 md:h-96 object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Article Content with Sidebar Layout */}
      <section className="w-full px-6 pb-16" ref={contentRef}>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[280px_1fr] gap-12">
            {/* Table of Contents Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-32 bg-zinc-50 rounded-2xl p-6 border border-zinc-200">
                <p className="font-bold text-black mb-4 text-sm uppercase tracking-wider">Contents</p>
                <nav className="space-y-2">
                  {tableOfContents.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`block text-left text-sm w-full py-2 px-3 rounded-lg transition-all ${
                        activeSection === item.id 
                          ? "bg-black text-white font-medium" 
                          : "text-zinc-600 hover:bg-zinc-200"
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <div className="max-w-3xl">
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="prose prose-lg max-w-none article-content"
                dangerouslySetInnerHTML={{ 
                  __html: article.content
                    .replace(/<div class="stat-card">/g, '<div class="bg-black text-white rounded-2xl p-6 my-8 text-center">')
                    .replace(/<div class="stat-number">/g, '<div class="text-4xl md:text-5xl font-black mb-2">')
                    .replace(/<div class="stat-label">/g, '<div class="text-sm text-zinc-300">')
                    .replace(/<blockquote class="tweet-quote"[^>]*>/g, '<blockquote class="border-l-4 border-black pl-6 py-2 my-8 bg-zinc-50 rounded-r-xl relative group">')
                    .replace(/<div class="related-guide">/g, '<div class="bg-zinc-100 border border-zinc-200 rounded-xl p-4 my-6 flex items-center gap-3">')
                }}
              />

              {/* Click to Tweet for tweet quotes */}
              <style jsx>{`
                .article-content blockquote {
                  position: relative;
                }
                .article-content blockquote::after {
                  content: "Click to Tweet";
                  position: absolute;
                  top: 8px;
                  right: 8px;
                  font-size: 10px;
                  background: #000;
                  color: #fff;
                  padding: 4px 8px;
                  border-radius: 12px;
                  opacity: 0;
                  transition: opacity 0.2s;
                  cursor: pointer;
                }
                .article-content blockquote:hover::after {
                  opacity: 1;
                }
                .article-content blockquote:hover {
                  background: #f3f4f6;
                }
              `}</style>

              {/* End of Article CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-12 bg-black text-white rounded-2xl p-8 text-center"
              >
                <h3 className="text-2xl font-bold mb-3">Ready to grow your Kolkata business?</h3>
                <p className="text-zinc-300 mb-6">Get a free consultation and discover how we can help you achieve similar results.</p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link 
                    href="/consultation"
                    className="bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-zinc-100 transition-all"
                  >
                    Book Free Consultation
                  </Link>
                  <Link 
                    href="/contact"
                    className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-full font-bold hover:bg-white hover:text-black transition-all"
                  >
                    Talk to an Expert
                  </Link>
                </div>
              </motion.div>

              {/* Share Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mt-12 pt-8 border-t border-zinc-200"
              >
                <p className="font-bold text-black mb-4">Share this article</p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`, '_blank')}
                    className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </button>
                  <button 
                    onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`, '_blank')}
                    className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </button>
                  <button 
                    onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`, '_blank')}
                    className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </button>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      alert("Link copied to clipboard!");
                    }}
                    className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </button>
                </div>
              </motion.div>

              {/* Author Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-8 bg-zinc-50 rounded-2xl p-6 border border-zinc-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-zinc-300 rounded-full flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="font-bold text-black">{article.author}</p>
                    <p className="text-zinc-500 text-sm mb-2">{article.authorRole}</p>
                    <p className="text-zinc-600 text-sm mb-3">
                      Helping Kolkata businesses grow through strategic digital marketing. 
                      Passionate about local business success stories.
                    </p>
                    <div className="flex gap-2">
                      <a href="#" className="text-zinc-400 hover:text-black transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="w-full py-16 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm tracking-widest text-zinc-500 mb-4 uppercase">
              {relatedArticles.length > 0 ? "Related Articles" : "You May Also Like"}
            </p>
            <h2 className="text-3xl font-bold text-black mb-8">More Stories from Media FleetBlue</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {suggestions.map((suggestion, index) => (
                <motion.div
                  key={suggestion.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-lg transition-all group"
                >
                  <div className="h-48 bg-gradient-to-br from-zinc-100 to-zinc-200">
                    <img 
                      src={suggestion.image} 
                      alt={suggestion.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-bold text-zinc-500 uppercase">{suggestion.category}</span>
                    <h3 className="font-bold text-lg text-black mt-2 mb-2 group-hover:text-zinc-600 transition-colors line-clamp-2">
                      {suggestion.title}
                    </h3>
                    <p className="text-zinc-500 text-sm mb-3 line-clamp-2">{suggestion.excerpt}</p>
                    <Link 
                      href={`/blog/${suggestion.id}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-black hover:underline"
                    >
                      Read Article
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comments Section */}
      <section className="w-full py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-black mb-2">Comments ({comments.length})</h3>
            <p className="text-zinc-500 mb-8">Join the conversation about this article</p>
            
            {/* Comment Form */}
            <form onSubmit={handleCommentSubmit} className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200 mb-8">
              <h4 className="font-bold text-black mb-4">Leave a comment</h4>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={newComment.name}
                  onChange={(e) => setNewComment({ ...newComment, name: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-zinc-200 bg-white focus:outline-none focus:border-black"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={newComment.email}
                  onChange={(e) => setNewComment({ ...newComment, email: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-zinc-200 bg-white focus:outline-none focus:border-black"
                  required
                />
              </div>
              <textarea
                placeholder="Share your thoughts..."
                value={newComment.text}
                onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white focus:outline-none focus:border-black mb-4 resize-none"
                required
              />
              <button
                type="submit"
                className="bg-black text-white px-6 py-3 rounded-full font-bold hover:bg-zinc-800 transition-all"
              >
                Post Comment
              </button>
              <p className="text-xs text-zinc-400 mt-3">Your comment will be moderated before appearing publicly.</p>
            </form>

            {/* Comments List */}
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="border-b border-zinc-100 pb-6 last:border-0">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-zinc-200 rounded-full"></div>
                    <div>
                      <p className="font-bold text-black text-sm">{comment.name}</p>
                      <p className="text-zinc-400 text-xs">{comment.date}</p>
                    </div>
                  </div>
                  <p className="text-zinc-600 leading-relaxed">{comment.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Signup Strip */}
      <section className="w-full py-16 px-6 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-3xl font-bold text-white mb-3">Get weekly Kolkata marketing insights</h3>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
              Join 5,000+ Kolkata business owners and marketers. Get proven strategies, case studies, and local trends delivered to your inbox every week.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-zinc-400 focus:outline-none focus:border-white transition-all"
                required
              />
              <button
                type="submit"
                className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-zinc-100 transition-all whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-zinc-500 mt-4">No spam. Unsubscribe anytime. We respect your privacy.</p>
          </motion.div>
        </div>
      </section>

      {/* Back to Blog CTA */}
      <section className="w-full py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to All Articles
          </Link>
        </div>
      </section>

      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            author: {
              "@type": "Person",
              name: article.author,
            },
            datePublished: article.date,
            publisher: {
              "@type": "Organization",
              name: "Media FleetBlue",
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://mediafleetblue.com/blog/${article.id}`,
            },
          }),
        }}
      />
    </main>
  );
}
