import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import ProcessSection from "@/components/ProcessSection";
import ClientsSection from "@/components/ClientsSection";
import IndustriesSection from "@/components/IndustriesSection";
import CTA from "@/components/CTA";
import PitchExplorer from "@/components/PitchExplorer";
import { categories, industries, process as steps } from "@/data/site";
import ProductSection from "@/components/ProductSection";

const cover = {
  "video-walls": "indoor-led-video-wall",
  standees: "glass-standee-t-type",
  specialty: "transparent-holographic-led",
  "mirror-table": "touchscreen-table-display",
};
const featured = [
  "cob-led-display",
  "l-shape-led-video-wall",
  "luxury-interior-display",
  "curve-led-display",
];

export default function Home() {
  return (
    <>
      <HeroSection />

      <CategorySection />

          <PitchExplorer />


     <ProductSection/>

     <ProcessSection />

     <ClientsSection />
<IndustriesSection />

      <CTA />
    </>
  );
}