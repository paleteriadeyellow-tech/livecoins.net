import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { HowItWorks } from '../components/HowItWorks';
import { Novedades } from '../components/Novedades';
import { GamesGrid } from '../components/GamesGrid';
import { Features } from '../components/Features';
import { AppShowcase } from '../components/AppShowcase';
import { Pricing } from '../components/Pricing';
import { DownloadSection } from '../components/DownloadSection';
import { CtaBanner } from '../components/CtaBanner';
import { StickyDownload } from '../components/StickyDownload';
import { Footer } from '../components/Footer';

export function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Novedades />
        <GamesGrid />
        <Features />
        <AppShowcase />
        <Pricing />
        <DownloadSection />
        <CtaBanner />
      </main>
      <StickyDownload />
      <Footer />
    </>
  );
}
