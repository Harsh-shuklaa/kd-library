import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const faqs = [
    {
      question: "What are the opening hours?",
      answer: "We are open from 6:00 AM to 10:00 PM every day, including Sundays."
    },
    {
      question: "Is there a reserved seat facility?",
      answer: "Yes, we offer fixed reserved seats for Full Day members. For other plans, it's on a first-come-first-serve basis (though usually available)."
    },
    {
      question: "Is WiFi free for all students?",
      answer: "Yes, high-speed 5G WiFi is included in all membership plans with unlimited usage."
    },
    {
      question: "Can I take a demo before joining?",
      answer: "Absolutely! We offer a 1-day free demo so you can experience the environment before paying."
    },
    {
      question: "Is parking available?",
      answer: "Yes, we have sufficient parking space for both 2-wheelers and 4-wheelers with CCTV surveillance."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              >
                <span className="font-semibold text-primary">{faq.question}</span>
                {activeIndex === index ? <ChevronUp className="text-accent" /> : <ChevronDown className="text-gray-400" />}
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 text-gray-600 bg-white border-t border-gray-100">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
