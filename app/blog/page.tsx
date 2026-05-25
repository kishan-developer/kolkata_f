"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

// Categories with localized focus
const categories = [
  "All",
  "Digital Marketing",
  "Social Media Trends",
  "Branding Strategies",
  "Kolkata Business Stories",
  "Industry Insights",
  "Case Studies",
  "Tools & Resources",
  "Event Highlights",
  "Student + Career Tips",
  "Small Business Growth",
];

// Blog articles data
const articles = [
  {
    id: 1,
    title: "How Kolkata Businesses Can Use Instagram SEO in 2026",
    excerpt: "Discover the latest Instagram SEO strategies specifically tailored for Kolkata businesses to increase visibility and reach local customers.",
    category: "Social Media Trends",
    author: "Media FleetBlue Team",
    date: "Jan 15, 2026",
    readTime: "5 min read",
    image: "/blog/instagram-seo.jpg",
    trending: true,
  },
  {
    id: 2,
    title: "Best Branding Practices for Kolkata Startups",
    excerpt: "Learn how startups in Salt Lake, New Town, and Park Street are building memorable brands that resonate with Kolkata audiences.",
    category: "Branding Strategies",
    author: "Ananya Sen",
    date: "Jan 12, 2026",
    readTime: "7 min read",
    image: "/blog/branding-startups.jpg",
    trending: true,
  },
  {
    id: 3,
    title: "Case Study: How a Park Street Cafe Increased Footfall by 70%",
    excerpt: "An in-depth look at how strategic local SEO and social media marketing transformed a Park Street cafe's business.",
    category: "Case Studies",
    author: "Rahul Banerjee",
    date: "Jan 10, 2026",
    readTime: "8 min read",
    image: "/blog/cafe-case-study.jpg",
    trending: true,
  },
  {
    id: 4,
    title: "Top 10 Marketing Trends in Kolkata for 2026",
    excerpt: "Stay ahead of the curve with these emerging marketing trends shaping the Kolkata business landscape this year.",
    category: "Industry Insights",
    author: "Media FleetBlue Team",
    date: "Jan 8, 2026",
    readTime: "6 min read",
    image: "/blog/marketing-trends.jpg",
    trending: false,
  },
  {
    id: 5,
    title: "How People in Kolkata Shop Online: A Complete Guide",
    excerpt: "Understanding Kolkata's unique e-commerce behavior and how businesses can optimize their digital presence for local buyers.",
    category: "Kolkata Business Stories",
    author: "Priya Das",
    date: "Jan 5, 2026",
    readTime: "10 min read",
    image: "/blog/online-shopping.jpg",
    trending: false,
  },
  {
    id: 6,
    title: "Marketing Budget Guide for Kolkata Startups",
    excerpt: "A practical guide to allocating your marketing budget effectively as a new business in Kolkata's competitive market.",
    category: "Small Business Growth",
    author: "Arun Sharma",
    date: "Jan 3, 2026",
    readTime: "5 min read",
    image: "/blog/budget-guide.jpg",
    trending: false,
  },
  {
    id: 7,
    title: "How a Behala Boutique Generated 400 Leads in 30 Days",
    excerpt: "The complete strategy behind a Behala boutique's successful lead generation campaign using Meta ads and Instagram.",
    category: "Case Studies",
    author: "Media FleetBlue Team",
    date: "Dec 28, 2025",
    readTime: "6 min read",
    image: "/blog/behala-boutique.jpg",
    trending: false,
  },
  {
    id: 8,
    title: "How to Promote Your Restaurant During Durga Puja",
    excerpt: "Maximize your restaurant's visibility during Kolkata's biggest festival with these proven marketing strategies.",
    category: "Small Business Growth",
    author: "Sohini Ghosh",
    date: "Dec 25, 2025",
    readTime: "4 min read",
    image: "/blog/durga-puja-marketing.jpg",
    trending: false,
  },
  {
    id: 9,
    title: "Digital Marketing Workshop Highlights: Kolkata 2025",
    excerpt: "Key takeaways from our recent digital marketing workshop held at Sector V, featuring industry experts and local success stories.",
    category: "Event Highlights",
    author: "Media FleetBlue Team",
    date: "Dec 20, 2025",
    readTime: "5 min read",
    image: "/blog/workshop-highlights.jpg",
    trending: false,
  },
  {
    id: 10,
    title: "Career Tips for Aspiring Digital Marketers in Kolkata",
    excerpt: "Essential skills, certifications, and networking strategies for students and professionals looking to build a career in digital marketing.",
    category: "Student + Career Tips",
    author: "Debashish Roy",
    date: "Dec 18, 2025",
    readTime: "7 min read",
    image: "/blog/career-tips.jpg",
    trending: false,
  },
  {
    id: 11,
    title: "Free Social Media Content Calendar Template",
    excerpt: "Download our customizable content calendar template designed specifically for Kolkata businesses and local events.",
    category: "Tools & Resources",
    author: "Media FleetBlue Team",
    date: "Dec 15, 2025",
    readTime: "3 min read",
    image: "/blog/content-calendar.jpg",
    trending: false,
  },
  {
    id: 12,
    title: "How a Kolkata Influencer Grew from 8K to 50K Followers",
    excerpt: "The authentic growth strategy that helped a Kolkata-based lifestyle influencer build a genuine, engaged community.",
    category: "Kolkata Business Stories",
    author: "Tania Bose",
    date: "Dec 12, 2025",
    readTime: "6 min read",
    image: "/blog/influencer-growth.jpg",
    trending: false,
  },
];

// Popular posts for sidebar
const popularPosts = [
  { title: "How Kolkata Businesses Can Use Instagram SEO in 2026", views: "2.4k" },
  { title: "Case Study: How a Park Street Cafe Increased Footfall by 70%", views: "1.8k" },
  { title: "Marketing Budget Guide for Kolkata Startups", views: "1.5k" },
  { title: "How to Promote Your Restaurant During Durga Puja", views: "1.2k" },
];

// Case study links
const caseStudies = [
  { name: "Restaurants", count: 12 },
  { name: "Salons", count: 8 },
  { name: "Small Shops", count: 15 },
  { name: "Institutes", count: 6 },
  { name: "Influencers", count: 9 },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [email, setEmail] = useState("");

  // Filter articles
  const filteredArticles = articles.filter((article) => {
    const matchesCategory = activeCategory === "All" || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const trendingArticles = articles.filter((a) => a.trending).slice(0, 3);
  const featuredArticle = articles[0];
  const visibleArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const handleLeadMagnetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your Kolkata Marketing Guide will be sent to your email shortly.");
    setEmail("");
  };

  return (
    <main className="min-h-screen w-full bg-white text-black">
      {/* Hero Section */}
      <section className="w-full pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <span className="text-[10px] font-bold tracking-[0.2em] border border-black rounded-full px-5 py-2 text-black uppercase inline-block mb-6">
              Media FleetBlue Insights
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-black mb-4">
              Kolkata Business & Marketing Blog
            </h1>
            <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
              Insights, strategies, and stories to grow your Kolkata brand.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="max-w-2xl mx-auto relative"
          >
            <div className="relative">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search articles, tips, or Kolkata trends..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-full border border-zinc-200 bg-white text-black placeholder-zinc-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="w-full pb-8 px-6 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setVisibleCount(6);
                }}
                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  activeCategory === category
                    ? "bg-black text-white"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article Section */}
      {!searchQuery && activeCategory === "All" && (
        <section className="w-full py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm tracking-widest text-zinc-500 mb-4 uppercase">Featured Story</p>
              
              {/* Main Featured Story */}
              <div className="grid md:grid-cols-2 gap-8 bg-zinc-50 rounded-2xl overflow-hidden">
                <div className="h-64 md:h-auto bg-gradient-to-br from-zinc-200 to-zinc-300 flex items-center justify-center">
                  <div className="text-center text-zinc-500">
                   <img src="/homepage_images/1080_1.png" alt="brand" />
                    {/* <p className="text-sm">Featured Image</p> */}
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <span className="inline-block px-3 py-1 bg-black text-white text-xs font-bold rounded-full mb-4 w-fit">
                    {featuredArticle.category}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-black text-black mb-4 leading-tight">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-zinc-600 mb-6 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-zinc-300 rounded-full"></div>
                    <div>
                      <p className="font-bold  text-black text-sm">{featuredArticle.author}</p>
                      <p className="text-zinc-500 text-xs">{featuredArticle.date} · {featuredArticle.readTime}</p>
                    </div>
                  </div>
                  <Link
                    href={`/blog/${featuredArticle.id}`}
                    className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-zinc-800 transition-all w-fit"
                  >
                    Read Article
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Trending in Kolkata */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-12"
            >
              <p className="text-sm tracking-widest text-zinc-500 mb-4 uppercase">Trending in Kolkata</p>
              <div className="grid md:grid-cols-3 gap-6">
                {trendingArticles.slice(1).map((article, index) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-lg transition-all group"
                  >
                    <div className="h-80 bg-gradient-to-br from-zinc-100 to-zinc-200 flex items-center justify-center">
                      <img src="/homepage_images/1080_1.png" alt="brand" />
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-bold text-zinc-500 uppercase">{article.category}</span>
                      <h3 className="font-bold text-lg text-black mt-2 mb-2 group-hover:text-zinc-600 transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-zinc-500 text-sm mb-3 line-clamp-2">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-zinc-400">{article.readTime}</span>
                        <Link href={`/blog/${article.id}`} className="text-sm font-bold text-black hover:underline">
                          Read →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Blog Listing with Sidebar */}
      <section className="w-full py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_320px] gap-12">
            {/* Main Blog Grid */}
            <div>
              <p className="text-sm tracking-widest text-zinc-500 mb-6 uppercase">
                {searchQuery ? "Search Results" : activeCategory === "All" ? "Latest Articles" : activeCategory}
              </p>
              
              {filteredArticles.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-zinc-500">No articles found matching your criteria.</p>
                  <button
                    onClick={() => {
                      setActiveCategory("All");
                      setSearchQuery("");
                    }}
                    className="mt-4 text-black font-bold hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid md:grid-cols-2 gap-6">
                    {visibleArticles.map((article, index) => (
                      <motion.article
                        key={article.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05, duration: 0.4 }}
                        className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-lg transition-all group"
                      >
                        <div className="h-48 bg-gradient-to-br from-zinc-100 to-zinc-200 flex items-center justify-center relative">
                         <img src="/homepage_images/1080_1.png" alt="brand" className="w-full h-full object-cover" />
                          <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur text-xs font-bold rounded-full">
                            {article.category}
                          </span>
                        </div>
                        <div className="p-6">
                          <h3 className="font-bold text-xl text-black mb-3 group-hover:text-zinc-600 transition-colors line-clamp-2">
                            {article.title}
                          </h3>
                          <p className="text-zinc-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                            {article.excerpt}
                          </p>
                          <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-zinc-200 rounded-full"></div>
                              <span className="text-sm font-medium text-black">{article.author}</span>
                            </div>
                            <span className="text-xs text-zinc-400">{article.readTime}</span>
                          </div>
                          <p className="text-xs text-zinc-400 mt-2">{article.date}</p>
                        </div>
                      </motion.article>
                    ))}
                  </div>

                  {/* Load More Button */}
                  {hasMore && (
                    <div className="text-center mt-12">
                      <button
                        onClick={handleLoadMore}
                        className="bg-white border-2 border-black text-black px-8 py-3 rounded-full font-bold hover:bg-black hover:text-white transition-all"
                      >
                        Load More Articles
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Lead Magnet Box */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-black rounded-2xl p-6 text-white"
              >
                <h3 className="font-bold text-lg mb-2">Download Free Kolkata Marketing Guide</h3>
                <p className="text-zinc-300 text-sm mb-4">
                  Get our exclusive guide with strategies proven to work for Kolkata businesses.
                </p>
                <form onSubmit={handleLeadMagnetSubmit} className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-zinc-400 focus:outline-none focus:border-white transition-all"
                  />
                  <button
                    type="submit"
                    className="w-full bg-white text-black px-4 py-3 rounded-full font-bold hover:bg-zinc-100 transition-all"
                  >
                    Download Now
                  </button>
                </form>
              </motion.div>

              {/* Popular Kolkata Posts */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200"
              >
                <h3 className="font-bold text-lg mb-4 text-black">Popular Kolkata Posts</h3>
                <div className="space-y-4">
                  {popularPosts.map((post, index) => (
                    <div key={index} className="group cursor-pointer">
                      <p className="text-sm font-medium text-black group-hover:text-zinc-600 transition-colors line-clamp-2">
                        {post.title}
                      </p>
                      <p className="text-xs text-zinc-400 mt-1">{post.views} views</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Local Business Case Studies */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200"
              >
                <h3 className="font-bold text-lg mb-4 text-black">Case Studies by Industry</h3>
                <div className="space-y-2">
                  {caseStudies.map((study, index) => (
                    <Link
                      key={index}
                      href={`/case-studies/${study.name.toLowerCase().replace(" ", "-")}`}
                      className="flex items-center justify-between p-3 bg-white rounded-xl hover:shadow-md transition-all group"
                    >
                      <span className="text-sm font-medium text-black">{study.name}</span>
                      <span className="text-xs bg-black text-white px-2 py-1 rounded-full">{study.count}</span>
                    </Link>
                  ))}
                </div>
              </motion.div>

              {/* Categories List */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200"
              >
                <h3 className="font-bold text-lg mb-4 text-black">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.slice(1).map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setActiveCategory(category);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="px-3 py-1 bg-white border border-zinc-200 text-sm text-zinc-700 rounded-full hover:border-black hover:text-black transition-all"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Social Media Links */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200"
              >
                <h3 className="font-bold text-lg mb-4 text-black">Follow Us</h3>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                </div>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>

      {/* SEO Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Kolkata Business & Marketing Blog - Media FleetBlue",
            description: "Insights, strategies, and stories to grow your Kolkata brand. Digital marketing tips for Kolkata businesses.",
            url: "https://mediafleetblue.com/blog",
            publisher: {
              "@type": "Organization",
              name: "Media FleetBlue",
              logo: {
                "@type": "ImageObject",
                url: "https://mediafleetblue.com/logo.png",
              },
            },
          }),
        }}
      />
    </main>
  );
}
