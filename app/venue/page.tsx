import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import VenueCta from "@/components/venue/VenueCta";
import VenueInfo from "@/components/venue/VenueInfo";
import VenueIntro from "@/components/venue/VenueIntro";
import VenueStory from "@/components/venue/VenueStory";
import VibeMatcher from "@/components/venue/VibeMatcher";

export const metadata = { title: "The club — NOCTURNE" };

export default function VenuePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <VenueIntro />
        <div className="mx-auto max-w-7xl px-5 pb-20 md:px-10">
          <VenueStory />
        </div>
        <VibeMatcher />
        <VenueInfo />
        <VenueCta />
      </main>
      <SiteFooter />
    </>
  );
}
