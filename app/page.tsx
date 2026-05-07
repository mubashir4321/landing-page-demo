import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturedListings from './components/FeaturedListings';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedListings />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
