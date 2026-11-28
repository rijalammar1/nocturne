import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import UpcomingNights from "@/components/home/UpcomingNights";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <UpcomingNights />
        <HowItWorks />
      </main>
      <SiteFooter />
    </>
  );
}
