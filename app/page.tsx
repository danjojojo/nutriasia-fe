import { BentoGrid } from "@/components/bento/bento-grid";
import { HeroBanner } from "@/components/hero/hero-banner";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroBanner />
      <BentoGrid />
    </main>
  );
}
