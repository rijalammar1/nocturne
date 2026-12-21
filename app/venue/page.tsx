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
        <div
          id="zones"
          className="mx-auto max-w-7xl scroll-mt-20 px-5 py-12 md:px-10"
        >
          <VenueStory />
        </div>
        <VibeMatcher />
        <VenueInfo />
      </main>
      <SiteFooter />
    </>
  );
}
