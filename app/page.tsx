import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Solutions from '@/components/Solutions';
import Compare from '@/components/Compare';
import HowItWorks from '@/components/HowItWorks';
import Industries from '@/components/Industries';
import Features from '@/components/Features';
import CTABanner from '@/components/CTABanner';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollRevealInit from '@/components/ScrollRevealInit';

export default function Home() {
  return (
    <>
      <ScrollRevealInit />
      <Navbar />
      <Hero />
      <Stats />
      <Solutions />
      <Compare />
      <HowItWorks />
      <Industries />
      <Features />
      <CTABanner />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}
