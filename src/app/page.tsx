import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import StoryTimeline from "@/components/StoryTimeline";
import Gallery from "@/components/Gallery"; // కొత్త ఇంపోర్ట్

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-bg selection:bg-wedding-gold selection:text-black">
      <Hero />
      <StoryTimeline />
      <Gallery /> {/* ఇక్కడ యాడ్ చేశా */}
      <Countdown />
    </main>
  );
}