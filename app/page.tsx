import About from "@/components/home/About";
import EventPhotos from "@/components/home/EventPhotos";
import Hero from "@/components/home/Hero";
import HomeCta from "@/components/home/HomeCta";
import HowItWorks from "@/components/home/HowItWorks";
import Marquee from "@/components/home/Marquee";
import PosterStudio from "@/components/home/PosterStudio";
import Spaces from "@/components/home/Spaces";
import Specials from "@/components/home/Specials";
import Stats from "@/components/home/Stats";
import UpcomingNights from "@/components/home/UpcomingNights";
import Visit from "@/components/home/Visit";
import WhyUs from "@/components/home/WhyUs";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Spaces />
        <WhyUs />
        <Specials />
        <UpcomingNights />
        <EventPhotos />
        <HowItWorks />
        <PosterStudio />
        <Visit />
        <HomeCta />
      </main>
      <SiteFooter />
    </>
  );
}
