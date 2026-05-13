import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { PlatformsSection } from "@/components/platforms-section";
import { FeedSection } from "@/components/feed-section";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PlatformsSection />
        <FeedSection />
      </main>
      <Footer />
    </div>
  );
}
