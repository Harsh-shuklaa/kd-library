import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Users, Clock, Award, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const stats = [
    { icon: <Users size={32} />, value: "500+", label: "Students Helped" },
    { icon: <BookOpen size={32} />, value: "100+", label: "Seats Available" },
    { icon: <Clock size={32} />, value: "24/7", label: "Power Backup" },
    { icon: <Award size={32} />, value: "5+", label: "Years Experience" },
  ];

  return (
    <>
      <Helmet>
        <title>About Us | KD Library Rohtak</title>
        <meta name="description" content="Learn about KD Library's mission to provide the best study environment for students in Rohtak." />
      </Helmet>

      <section className="bg-primary py-20 text-center text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About KD Library</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Empowering students with a silent, focused, and premium study space.
          </p>
        </div>
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </section>

      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?q=80&w=800&auto=format&fit=crop" 
                alt="Students studying" 
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary mb-6">Our Mission & Vision</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                At KD Library, we believe that environment plays a crucial role in success. Our mission is to provide serious aspirants with a distraction-free zone where they can focus entirely on their goals.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Whether you are preparing for UPSC, CA, NEET, or Semester exams, our facility is designed to keep you comfortable and motivated for long study hours.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-accent">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">Excellence</h4>
                    <p className="text-sm text-gray-500">Premium facilities for best results.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-accent">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">Community</h4>
                    <p className="text-sm text-gray-500">Join a community of focused learners.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="bg-primary rounded-3xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="text-accent flex justify-center mb-4">{stat.icon}</div>
                  <h3 className="text-3xl md:text-4xl font-bold">{stat.value}</h3>
                  <p className="text-gray-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
