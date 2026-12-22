import HomeCta from "@/components/home/HomeCta";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import PageBackdrop from "@/components/ui/PageBackdrop";
import VenueHero from "@/components/venue/VenueHero";
import VenueInfo from "@/components/venue/VenueInfo";
import VenueStory from "@/components/venue/VenueStory";
import VibeMatcher from "@/components/venue/VibeMatcher";

export const metadata = { title: "The club — NOCTURNE" };

export default function VenuePage() {
  return (
    <>
      <SiteHeader />
      <main className="page-flow relative isolate">
        <PageBackdrop />
        <VenueHero />
        <VenueStory />
        <VibeMatcher />
        <VenueInfo />
        <HomeCta />
      </main>
      <SiteFooter />
    </>
  );
}
