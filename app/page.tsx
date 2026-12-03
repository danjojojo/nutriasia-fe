import { BentoGrid } from "@/components/bento/bento-grid";
import { BrandsScene } from "@/components/brands/brands-scene";
import { DeliverMobile } from "@/components/deliver/deliver-mobile";
import { DeliverScene } from "@/components/deliver/deliver-scene";
import { FooterMobile } from "@/components/footer/footer-mobile";
import { FooterScene } from "@/components/footer/footer-scene";
import { HeroBanner } from "@/components/hero/hero-banner";
import { ImpactMobile } from "@/components/impact/impact-mobile";
import { ImpactScene } from "@/components/impact/impact-scene";
import { NewsMobile } from "@/components/news/news-mobile";
import { NewsScene } from "@/components/news/news-scene";
import { PeopleMobile } from "@/components/people/people-mobile";
import { PeopleScene } from "@/components/people/people-scene";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <HeroBanner />
        <BentoGrid />
        <BrandsScene />
        <DeliverScene />
        <DeliverMobile />
        <PeopleScene />
        <PeopleMobile />
        <ImpactScene />
        <ImpactMobile />
        <NewsScene />
        <NewsMobile />
      </main>
      <FooterScene />
      <FooterMobile />
    </>
  );
}
