import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import Features from "@/components/landing/features";
import Pricing from "@/components/landing/pricing";
import Footer from "@/components/landing/footer";
import CreatorStories from "@/components/landing/creator-stories";
import HowItWorks from "@/components/landing/how-it-works";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      <CreatorStories />
      <HowItWorks />
      <Pricing />
      <Footer />
    </div>
  );
}
