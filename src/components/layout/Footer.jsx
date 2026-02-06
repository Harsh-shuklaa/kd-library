import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="bg-white p-2 rounded-lg group-hover:scale-105 transition-transform">
                <BookOpen className="text-primary w-6 h-6" />
              </div>
              <span className="text-2xl font-bold font-heading">KD Library</span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Provides the best silent environment for students to study with high-speed WiFi, AC seating, and comfortable furniture.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-accent">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Facilities', path: '/facilities' },
                { name: 'Pricing Plans', path: '/pricing' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-accent transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Facilities */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-accent">
              Our Facilities
            </h3>
            <ul className="space-y-3">
              {[
                'Silent Study Zone',
                'High-Speed WiFi',
                'AC / Non-AC Rooms',
                'Personal Charging Points',
                'Newspaper & Magazines',
                'RO Drinking Water'
              ].map((item) => (
                <li key={item} className="text-gray-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-accent">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="text-accent w-5 h-5 mt-1 shrink-0" />
                <span>
                  123, Model Town, Near City Park,<br />
                  Rohtak, Haryana - 124001
                </span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="text-accent w-5 h-5 shrink-0" />
                <a href="tel:+91XXXXXXXXXX" className="hover:text-white transition-colors">
                  +91 XXXXX XXXXX
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="text-accent w-5 h-5 shrink-0" />
                <a href="mailto:kdlibrary@gmail.com" className="hover:text-white transition-colors">
                  kdlibrary@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} KD Library. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
