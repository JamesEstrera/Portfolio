import TopNav from "@/components/layout/TopNav";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/home/HeroSection";
import ExpeditionOverview from "@/components/home/ExpeditionOverview";

import IntroLoader from "@/components/ui/IntroLoader";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <IntroLoader />
      <TopNav />

      <HeroSection />
      <ExpeditionOverview />

      <Footer />
    </main>
  );
}