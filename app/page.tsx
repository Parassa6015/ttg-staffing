import { Hero } from "@/components/sections/hero";
import { HowWeWork } from "@/components/sections/how-we-work";
import { DualCta } from "@/components/sections/dual-cta";
import { Faq } from "@/components/sections/faq";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowWeWork />
      <DualCta />
      <Faq />
    </>
  );
}
