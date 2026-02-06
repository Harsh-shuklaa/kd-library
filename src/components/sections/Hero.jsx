import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, MessageCircle, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1920&auto=format&fit=crop" 
          alt="Library Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70 mix-blend-multiply"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent font-semibold mb-6 backdrop-blur-sm border border-accent/20">
             Premium Study Space
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            KD Library – Best Study <br/> <span className="text-accent">Library for Students</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            Silent environment, high-speed WiFi, AC seating, and affordable membership plans to help you focus and succeed.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/booking" className="btn-primary w-full sm:w-auto justify-center">
              <UserPlus size={20} />
              Join Now
            </a>
            <a 
              href="https://wa.me/91XXXXXXXXXX?text=Hi%20KD%20Library,%20I%20want%20to%20join%20membership" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-secondary w-full sm:w-auto justify-center"
            >
              <MessageCircle size={20} />
              WhatsApp Now
            </a>
            <a href="tel:+91XXXXXXXXXX" className="btn-secondary w-full sm:w-auto justify-center border-white/20 hover:bg-white/10">
              <Phone size={20} />
              Call Now
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Wave Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-full h-16 md:h-24 fill-secondary">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
