import { buildMetadata } from "@/lib/seo/metadata";
import AboutPaul from "@/components/home/AboutPaul";
import Approach from "@/components/home/Approach";
import CTA from "@/components/home/CTA";
import Hero from "@/components/home/Hero";
import MarketBrief from "@/components/home/MarketBrief";
import NeighborhoodHub from "@/components/home/NeighborhoodHub";
import Process from "@/components/home/Process";

export const metadata = buildMetadata({
  title: "Denver Property Advisors | Data-Driven Real Estate Advisory",
  description:
    "Strategic, data-backed real estate advisory for buyers, sellers, and investors across Denver's most competitive neighborhoods.",
  path: "/"
});

export default function HomePage() {
  return (
    <div className="grid">
      <Hero />
      <Approach />
      <NeighborhoodHub />
      <MarketBrief />
      <Process />
      <AboutPaul />
      <CTA />
    </div>
  );
}
