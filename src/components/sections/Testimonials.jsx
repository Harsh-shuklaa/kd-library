import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: "Rahul Sharma",
      role: "UPSC Aspirant",
      review: "The silent environment at KD Library helped me clear my prelims. Best library in Rohtak!",
      rating: 5
    },
    {
      name: "Priya Verma",
      role: "CA Student",
      review: "Amazing facilities! The WiFi speed is great for my online classes, and the AC is always working.",
      rating: 5
    },
    {
      name: "Amit Singh",
      role: "Medical Student",
      review: "Very comfortable seating and the owner is very cooperative. Highly recommended for serious students.",
      rating: 5
    },
    {
      name: "Sneha Gupta",
      role: "SSC Aspirant",
      review: "Safe interaction and secure environment for girls. CCTV coverage makes it very safe.",
      rating: 4
    }
  ];

  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">
            Student <span className="text-accent">Testimonials</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See what our students say about their experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={`${i < review.rating ? 'text-accent fill-accent' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">"{review.review}"</p>
              <div>
                <h4 className="font-bold text-primary">{review.name}</h4>
                <span className="text-xs text-gray-500">{review.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
