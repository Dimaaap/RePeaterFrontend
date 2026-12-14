import { Navbar } from "@/components";
import Footer from "@/components/shared/Footer";
import Features from "@/components/shared/main_page/Features";
import Hero from "@/components/shared/main_page/Hero";
import HowItWorks from "@/components/shared/main_page/HowItWorks";
import WordOfTheDay from "@/components/shared/main_page/WordOfTheDay";
import FinalCTA from "@/components/ui/FinalCTA";
import WordPreviewCard from "@/components/ui/WordPreviewCard";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#171516] text-[#F5F0EB]">
      <Navbar />
      <WordPreviewCard />
      <Hero />
      <Features />
      <HowItWorks />
      <WordOfTheDay />
      <FinalCTA />
      <Footer />
    </main>
  );
}
