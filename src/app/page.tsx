import type { Metadata } from "next";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturedArticles } from "@/components/FeaturedArticles";
import { Categories } from "@/components/Categories";
import { Statement } from "@/components/Statement";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    absolute: "Vital · Performance & health optimisation for real life.",
  },
  description:
    "A modern health and performance publication for real people. Practical guides on training, recovery, nutrition, lifestyle and performance, without biohacking theatre, influencer noise or supplement hype.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Vital · Performance & health optimisation for real life.",
    description:
      "Practical guides on training, recovery, nutrition, lifestyle and performance, written for real people, not influencers.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vital · Performance & health optimisation for real life.",
    description:
      "Practical guides on training, recovery, nutrition, lifestyle and performance.",
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <FeaturedArticles />
        <Categories />
        <Statement />
      </main>
      <Footer />
    </>
  );
}
