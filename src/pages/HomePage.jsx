import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import { Showcase } from "@/components/sections/Showcase";
import { Growth } from "@/components/sections/Growth";
import { Achievements } from "@/components/sections/Achievements";
import { Resume } from "@/components/sections/Resume";
import { Contact } from "@/components/sections/Contact";
import { ShowcaseVideo } from "@/components/sections/ShowcaseVideo";

export default function HomePage() {
  return (
    <>
      <a href="#main" className="sr-only z-[60] bg-white p-2 focus:not-sr-only focus:fixed focus:left-2 focus:top-2">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Showcase />
        <ShowcaseVideo />
        <Growth />
        <Achievements />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
