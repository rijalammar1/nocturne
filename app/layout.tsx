import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import AgeGate from "@/components/layout/AgeGate";
import Intro from "@/components/layout/Intro";
import Konami from "@/components/layout/Konami";
import MiniPlayer from "@/components/sound/MiniPlayer";
import { SoundProvider } from "@/components/sound/SoundProvider";
import { AGE_FLAG_SCRIPT } from "@/lib/age";
import { LocaleProvider } from "@/lib/i18n";
import "./globals.css";
import "./effects.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "NOCTURNE — Table Reservations",
  description: "Reserve your table in 3D.",
};

/** Runs before first paint so returning visitors never see the intro flash. */
const INTRO_FLAG = `(function(){var r=document.documentElement;try{var skip=sessionStorage.getItem('nocturne-intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches;r.dataset.intro=skip?'seen':'play'}catch(e){r.dataset.intro='seen'}})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: AGE_FLAG_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: INTRO_FLAG }} />
      </head>
      <body suppressHydrationWarning>
        <LocaleProvider>
          <SoundProvider>
            <AgeGate />
            <Intro />
            <Konami />
            <div aria-hidden className="grain" />
            {children}
            <MiniPlayer />
          </SoundProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
