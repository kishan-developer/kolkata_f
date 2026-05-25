import Image from "next/image";
import MeetTheFounder from "./components/MeetTheFounder";
import Testimonial from "./components/Testimonial";
import FaqSection from "./components/FaqSection";
import WhatWeDo from "./components/WhatWeDo";
import ClientSlider from "./components/ClientSlider";
import WhyChooseUs from "./components/WhyChooseUs";
import IndustriesWeServe from "./components/IndustriesWeServe";
import IndustriesAndPlans from "./components/IndustriesAndPlans";
import TestimonialsAndCTA from "./components/TestimonialsAndCTA";
import WhatWeDo_New from "./components/WhatWeDo_New";
import CaseStudies from "./components/CaseStudies";

export default function Home() {
  const clients = [
    { name: "FAB", logo: "/clients/fab.svg" },
    { name: "KPIT", logo: "/clients/kpit.svg" },
    { name: "TATA", logo: "/clients/tata.svg" },
    { name: "BMW", logo: "/clients/bmw.svg" },
    { name: "SONY", logo: "/clients/sony.svg" },
    { name: "HUGGIES", logo: "/clients/huggies.svg" },
    { name: "ETON", logo: "/clients/eton.svg" },
    { name: "Star", logo: "/clients/star.svg" },
    { name: "P&G", logo: "/clients/pg.svg" },
  ];


  return (
    <main className="relative min-h-screen w-full bg-white overflow-hidden flex flex-col items-center">

      {/* Main Hero Content */}
      <main className="flex-1 w-full max-w-7xl px-2 md:px-8 pt-30 md:pt-40 pb-10 md:pb-20 flex flex-col md:flex-row items-center justify-between gap-12">

        {/* Left Side: Lion Head Dotted Pattern */}
        <div className="hidden md:flex flex-1 items-center justify-center animate-float">
          <img src="/homepage_images/1080_1.png" alt="banner" />
        </div>

        {/* Right Side: Text Content */}
        <div className="flex-1 flex flex-col items-start gap-4 md:gap-10">
          <span className="text-[9px] md:text-[10px] font-bold tracking-[0.2em] border-[1px] border-black rounded-full px-2 md:px-5 py-2 text-black uppercase">
            Digital Marketing Agency in Kolkata
          </span>

          <h1 className=" text-4xl md:text-[70px] font-black tracking-tight text-black dark:text-black leading-[0.9] uppercase">
            Kolkata's Most Trusted Digital Marketing Agency

          </h1>

          <p className="text-md md:text-1xl text-zinc-600 dark:text-zinc-400 max-w-xl font-medium leading-relaxed">
            We help Kolkata businesses grow online — with SEO, social media, personal branding, influencer marketing, and performance advertising that actually converts.
          </p>

          <article className="text-black text-sm ">
            Proudly serving 100+ brands across Salt Lake, New Town, Park Street & all of Kolkata.
          </article>

          <div className="flex  gap-2 md:gap-4">
            <button className="bg-black text-white px-2 md:px-8 py-3 rounded-full text-sm font-bold hover:bg-zinc-800 transition-all transform hover:scale-105 active:scale-95 shadow-lg">
              Get Free Consultation
            </button>

            <button className="bg-white border border-zinc-200 text-black px-8 py-3 rounded-full text-sm font-bold hover:bg-zinc-50 transition-all transform hover:scale-105 active:scale-95">
              View Our Plans
            </button>
          </div>
        </div>
      </main>


      {/*  add some section in this page  */} 
      

      
      <ClientSlider clients={clients} />
      
      <WhatWeDo_New />

      <WhatWeDo />

      <section className="w-full hidden md:flex items-center justify-center py-20" >
        <img src="/homepage_images/1920_2.jpeg" alt="image" className="max-w-6xl" />
      </section>

      <WhyChooseUs />

      <IndustriesWeServe />

      <CaseStudies />

      <MeetTheFounder />

      <TestimonialsAndCTA />

      <FaqSection />

      {/* Floating Chat Bubble with Circular Text */}
      <section className="fixed bottom-12 right-12 z-50">
        <div className="relative flex items-center justify-center w-24 h-24 group cursor-pointer">
          {/* Rotating SVG Circular Text */}
          <svg className="absolute inset-0 w-full h-full animate-spin-slow" viewBox="0 0 100 100">
            <defs>
              <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
            </defs>
            <text className="text-[9px] uppercase font-bold fill-zinc-400 tracking-[0.3em]">
              <textPath href="#circlePath">
                - contact - contact - contact - contact
              </textPath>
            </text>
          </svg>


          {/* Center Chat Icon */}
          <div className="w-16 h-16 bg-black dark:bg-white rounded-full flex items-center justify-center shadow-2xl transform transition-all duration-300 group-hover:scale-110">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="white" className="dark:fill-black">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5L2 22l5-1.338C8.47 21.513 10.179 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
            </svg>
            {/* Badge */}
            <div className="absolute top-2 right-2 w-5 h-5 bg-red-600 rounded-full flex items-center justify-center text-[10px] font-black text-white border-2 border-white dark:border-black">
              1
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
