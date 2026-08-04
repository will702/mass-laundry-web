import { CaraOrder } from "@/components/CaraOrder";
import { Harga } from "@/components/Harga";
import { Hero } from "@/components/Hero";
import { Instagram } from "@/components/Instagram";
import { Layanan } from "@/components/Layanan";
import { Lokasi } from "@/components/Lokasi";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StickyCta } from "@/components/StickyCta";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pb-20 md:pb-0">
        <Hero />
        <Layanan />
        <Harga />
        <CaraOrder />
        <Lokasi />
        <Instagram />
      </main>
      <SiteFooter />
      <StickyCta />
    </>
  );
}
