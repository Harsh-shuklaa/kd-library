import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/sections/Hero';
import Features from '../components/sections/Features';
import Pricing from '../components/sections/Pricing';
import Gallery from '../components/sections/Gallery';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';
import ContactSection from '../components/sections/ContactSection';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>KD Library | Best Study Library Near You in Rohtak</title>
        <meta name="description" content="KD Library offers a peaceful study environment with AC seating, high-speed WiFi, and affordable membership plans. Book your seat today for focused learning." />
        <meta name="keywords" content="study library, KD Library, best library near me, reading library, student library, library membership, rohtak library" />
      </Helmet>
      
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Gallery />
        <Testimonials />
        <FAQ />
        <ContactSection />
      </main>
    </>
  );
};

export default Home;
