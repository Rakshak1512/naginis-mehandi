import './styles/globals.css';
import CustomCursor from './components/CustomCursor.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

import HeroSection      from './sections/HeroSection.jsx';
import AboutSection     from './sections/AboutSection.jsx';
import ServicesSection  from './sections/ServicesSection.jsx';
import MehendiSection   from './sections/MehendiSection.jsx';
import MakeupSection    from './sections/MakeupSection.jsx';
import HairstylesSection from './sections/HairstylesSection.jsx';
import GallerySection   from './sections/GallerySection.jsx';
import SignatureSection from './sections/SignatureSection.jsx';
import ReviewsSection   from './sections/ReviewsSection.jsx';
import ContactSection   from './sections/ContactSection.jsx';
import CTASection       from './sections/CTASection.jsx';

export default function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <MehendiSection />
        <MakeupSection />
        <HairstylesSection />
        <GallerySection />
        <SignatureSection />
        <ReviewsSection />
        <ContactSection />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}
