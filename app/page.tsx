import Header from '@/components/Header';
import Hero from '@/components/Hero';
import RollingBanners from '@/components/RollingBanners';
import Categories from '@/components/Categories';
import Trending from '@/components/Trending';
import SocialProof from '@/components/SocialProof';
import ValueProps from '@/components/ValueProps';
import OfferBanner from '@/components/OfferBanner';
import EmailCapture from '@/components/EmailCapture';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <RollingBanners />
      <Categories />
      <Trending />
      <OfferBanner />
      <SocialProof />
      <ValueProps />
      <EmailCapture />
      <Footer />
    </main>
  );
}
