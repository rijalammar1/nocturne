import About from "@/components/home/About";
import EventPhotos from "@/components/home/EventPhotos";
import Hero from "@/components/home/Hero";
import HomeBackdrop from "@/components/home/HomeBackdrop";
import HomeCta from "@/components/home/HomeCta";
import HowItWorks from "@/components/home/HowItWorks";
import Marquee from "@/components/home/Marquee";
import PhotoStrip from "@/components/home/PhotoStrip";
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
      <main className="home-flow relative isolate">
        <HomeBackdrop />
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Spaces />
        <WhyUs />
        <PhotoStrip />
        <Specials />
        <UpcomingNights />
        <EventPhotos />
        <HowItWorks />
        <Visit />
        <HomeCta />
      </main>
      <SiteFooter />
    </>
  );
}
