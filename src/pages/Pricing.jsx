import React from 'react';
import { Helmet } from 'react-helmet-async';
import PricingSection from '../components/sections/Pricing';

const PricingPage = () => {
  return (
    <>
      <Helmet>
        <title>Membership Plans | KD Library</title>
        <meta name="description" content="Affordable membership plans for KD Library. Choose from Morning, Evening, or Full Day slots." />
      </Helmet>

      <section className="bg-primary py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Membership Plans</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Transparent pricing with no hidden costs. Join us today!
          </p>
        </div>
      </section>

      <PricingSection />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-accent to-orange-500 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="text-3xl font-bold mb-2">Quarterly Payment Discount</h3>
                <p className="text-white/90 text-lg">Pay for 3 months together and get <span className="font-bold text-white text-2xl">10% OFF</span> instantly!</p>
              </div>
              <a 
                href="/contact" 
                className="bg-white text-accent px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all whitespace-nowrap"
              >
                Claim Offer
              </a>
            </div>
            {/* Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gray-50 text-center">
         <div className="container mx-auto px-4">
             <h2 className="text-2xl font-bold text-primary mb-8">Detailed Slot Timings</h2>
             <div className="overflow-x-auto max-w-4xl mx-auto rounded-xl shadow border border-gray-200">
                 <table className="w-full text-left border-collapse bg-white">
                     <thead className="bg-primary text-white">
                         <tr>
                             <th className="p-4 border-b border-gray-200">Plan Name</th>
                             <th className="p-4 border-b border-gray-200">Duration</th>
                             <th className="p-4 border-b border-gray-200">Timings</th>
                             <th className="p-4 border-b border-gray-200">Price</th>
                         </tr>
                     </thead>
                     <tbody>
                         <tr className="border-b border-gray-100 hover:bg-gray-50">
                             <td className="p-4 text-primary font-medium">Early Bird</td>
                             <td className="p-4 text-gray-600">5 Hours</td>
                             <td className="p-4 text-gray-600">6:00 AM - 11:00 AM</td>
                             <td className="p-4 font-bold text-primary">₹500</td>
                         </tr>
                         <tr className="border-b border-gray-100 hover:bg-gray-50">
                             <td className="p-4 text-primary font-medium">Afternoon Shift</td>
                             <td className="p-4 text-gray-600">6 Hours</td>
                             <td className="p-4 text-gray-600">12:00 PM - 6:00 PM</td>
                             <td className="p-4 font-bold text-primary">₹600</td>
                         </tr>
                         <tr className="border-b border-gray-100 hover:bg-gray-50">
                             <td className="p-4 text-primary font-medium">Night Owl</td>
                             <td className="p-4 text-gray-600">5 Hours</td>
                             <td className="p-4 text-gray-600">5:00 PM - 10:00 PM</td>
                             <td className="p-4 font-bold text-primary">₹600</td>
                         </tr>
                         <tr className="hover:bg-gray-50">
                             <td className="p-4 text-primary font-medium">Full Day Pro</td>
                             <td className="p-4 text-gray-600">16 Hours</td>
                             <td className="p-4 text-gray-600">6:00 AM - 10:00 PM</td>
                             <td className="p-4 font-bold text-primary">₹1200</td>
                         </tr>
                     </tbody>
                 </table>
             </div>
         </div>
      </section>
    </>
  );
};

export default PricingPage;
