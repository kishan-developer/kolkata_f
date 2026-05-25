import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Tracker from "./components/Tracker";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "Best Digital Marketing Agency in Kolkata | Media FleetBlue",
  description: "Media FleetBlue is Kolkata's #1 digital marketing agency. We offer SEO, social media, website development, personal branding, influencer marketing & consultation. Get a free quote today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased transition-colors duration-300`}
    >
      <body className="min-h-full flex flex-col items-center justify-center antialiased">
        <Providers>
          <Header />
          <>
            {children}
          </>
          <Footer />
          <Tracker />
        </Providers>
      </body>
    </html>
  );
}
