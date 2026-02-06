import React from 'react';
import { Helmet } from 'react-helmet-async';
import ContactSection from '../components/sections/ContactSection';

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | KD Library</title>
        <meta name="description" content="Get in touch with KD Library. Call, WhatsApp, or visit us in Rohtak." />
      </Helmet>

      <section className="bg-primary py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            We are here to answer your queries and help you join.
          </p>
        </div>
      </section>

      <ContactSection />
    </>
  );
};

export default Contact;
