import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuCarousel from './components/MenuCarousel';
import QuoteSection from './components/QuoteSection';
import AboutSection from './components/AboutSection';
import FeaturedSection from './components/FeaturedSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-black">
      <Navbar />
      <Hero />
      <MenuCarousel />
      <FeaturedSection />
      <QuoteSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default App
