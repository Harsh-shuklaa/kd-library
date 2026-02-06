import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Wifi, VolumeX, Database, Zap, Car, Coffee, ShieldCheck, Thermometer } from 'lucide-react';

const Facilities = () => {
  const facilities = [
    {
      icon: <VolumeX size={40} />,
      title: "Pin-Drop Silence",
      desc: "Strictly maintained silent zone to ensure 100% focus for all students."
    },
    {
      icon: <Wifi size={40} />,
      title: "High-Speed WiFi",
      desc: "Business class 5G WiFi access for lag-free video lectures and research."
    },
    {
      icon: <Thermometer size={40} />,
      title: "AC & Non-AC Rooms",
      desc: "Choose between fully air-conditioned rooms or well-ventilated non-AC halls."
    },
    {
      icon: <Database size={40} />,
      title: "Reserved Seating",
      desc: "Get your own dedicated desk that no one else can use during your slot."
    },
    {
      icon: <Coffee size={40} />,
      title: "Cafeteria Zone",
      desc: "Separate area for lunch and tea breaks so study halls remain undisturbed."
    },
    {
      icon: <Zap size={40} />,
      title: "Power Backup",
      desc: "Heavy-duty inverter and generator backup ensures zero downtime."
    },
    {
      icon: <Car size={40} />,
      title: "Ample Parking",
      desc: "Safe and spacious parking area for bicycles, bikes, and cars."
    },
    {
      icon: <ShieldCheck size={40} />,
      title: "CCTV Security",
      desc: "24x7 surveillance cameras for the safety of students and their belongings."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Facilities | KD Library</title>
        <meta name="description" content="Explore the premium facilities at KD Library: AC rooms, High-speed WiFi, Reserved seating, and more." />
      </Helmet>

      <section className="bg-primary py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Our Facilities</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Everything you need for a productive study session.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {facilities.map((facility, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-b-4 border-transparent hover:border-accent group">
                <div className="text-primary mb-6 group-hover:text-accent transition-colors">
                  {facility.icon}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{facility.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {facility.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Facilities;
