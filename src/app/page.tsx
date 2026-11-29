import { Hero } from "@/components/sections/Hero";
import { EmergingMasters } from "@/components/sections/EmergingMasters";
import { Features } from "@/components/sections/Features";
import { Clients } from "@/components/sections/Clients";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Showcase } from "@/components/sections/Showcase";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { CtaFooter } from "@/components/sections/CtaFooter";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-white">
      <Hero />
      <EmergingMasters />
      <Features />
      <Clients />
      <HowItWorks />
      <Showcase />
      <Testimonials />
      <Faq />
      <CtaFooter />
    </main>
  );
}
