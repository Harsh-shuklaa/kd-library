import React from 'react';
import { motion } from 'framer-motion';
import { VolumeX, Wifi, Fan, Zap, Cctv, Droplets } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <VolumeX size={40} />,
      title: "Silent Study Zone",
      desc: "Pin-drop silence maintained strictly for undisturbed focus."
    },
    {
      icon: <Wifi size={40} />,
      title: "High-Speed WiFi",
      desc: "Unlimited 5G fiber internet for seamless online lectures."
    },
    {
      icon: <Fan size={40} />,
      title: "AC / Non-AC Seating",
      desc: "Comfortable temperature control for all weather conditions."
    },
    {
      icon: <Zap size={40} />,
      title: "Power Backup",
      desc: "24/7 unhindered electric supply for continuous study."
    },
    {
      icon: <Cctv size={40} />,
      title: "CCTV Security",
      desc: "Fully monitored premises ensuring student safety."
    },
    {
      icon: <Droplets size={40} />,
      title: "RO Drinking Water",
      desc: "Hygienic chilled and normal water facility available."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">
            Why Choose <span className="text-accent">KD Library?</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide everything a student needs to study effectively.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              variants={itemVariants}
            >
              <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
