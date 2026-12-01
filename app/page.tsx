import { BentoGrid } from "@/components/bento/bento-grid";
import { BrandsScene } from "@/components/brands/brands-scene";
import { DeliverScene } from "@/components/deliver/deliver-scene";
import { HeroBanner } from "@/components/hero/hero-banner";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroBanner />
      <BentoGrid />
      <BrandsScene />
      <DeliverScene />
    </main>
  );
}
