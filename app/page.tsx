
import { CommunityReviews } from "@/components/home/CommunityReviews";
import { DiscoverySection } from "@/components/home/DiscoverySection";
import { ElixaIndexIntro } from "@/components/home/elixa-index-intro";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/hero";
import { TopPerformers } from "@/components/home/top-performers";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <main className="flex flex-1 flex-col">
        <Hero />
        <TopPerformers />
        <ElixaIndexIntro />
        <DiscoverySection />
        <CommunityReviews />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
