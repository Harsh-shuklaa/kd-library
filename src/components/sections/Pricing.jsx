import React from 'react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const plans = [
    {
      name: "Basic Plan",
      time: "Morning (6AM - 12PM)",
      price: "₹600",
      features: ["Silent Zone Access", "High-Speed WiFi", "Newspaper Access", "RO Water"],
      highlight: false
    },
    {
      name: "Standard Plan",
      time: "Evening (12PM - 6PM)",
      price: "₹800",
      features: ["AC Seating", "High-Speed WiFi", "Personal Charging Point", "Locker Facility"],
      highlight: true
    },
    {
      name: "Full Day Plan",
      time: "Full Day (6AM - 10PM)",
      price: "₹1200",
      features: ["Reserved Seat", "Uninterrupted AC", "High-Speed WiFi", "Locker & Parking"],
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">
            Affordable <span className="text-accent">Membership Plans</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose a plan that suits your study schedule. No hidden charges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col ${
                plan.highlight ? 'border-2 border-accent transform md:-translate-y-4' : 'border border-gray-100'
              }`}
            >
              {plan.highlight && (
                <div className="bg-accent text-white text-center py-1 text-sm font-semibold uppercase tracking-wider">
                  Students Choice
                </div>
              )}
              <div className="p-8 flex-grow">
                <h3 className="text-2xl font-bold text-primary mb-2">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-6">{plan.time}</p>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  <span className="text-gray-500 ml-2">/ month</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-600">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                        <Check size={14} className="text-green-600" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 pt-0 mt-auto">
                <Link 
                  to="/booking" 
                  className={`block w-full text-center py-3 rounded-xl font-semibold transition-all ${
                    plan.highlight 
                      ? 'bg-primary text-white hover:bg-primary/90' 
                      : 'bg-gray-100 text-primary hover:bg-gray-200'
                  }`}
                >
                  Book Seat Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
