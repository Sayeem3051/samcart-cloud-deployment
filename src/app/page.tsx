import { ArrivalsSection } from "@/components/home/ArrivalsSection";
import { CollectionsSection } from "@/components/home/CollectionsSection";
import { HeroSection } from "@/components/home/HeroSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { StorySection } from "@/components/home/StorySection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <HeroSection />
      <CollectionsSection />
      <ArrivalsSection />
      <StorySection />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
