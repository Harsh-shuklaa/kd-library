import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Check, User, Info, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const Booking = () => {
  const [selectedRoom, setSelectedRoom] = useState('AC'); // 'AC' or 'NON-AC'
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('Standard'); // Default plan

  // Mock Seat Data Generator
  const generateSeats = (type, count) => {
    return Array.from({ length: count }, (_, i) => ({
      id: `${type}-${i + 1}`,
      label: `${type.charAt(0)}${i + 1}`,
      status: Math.random() < 0.2 ? 'occupied' : 'available', // Randomly occupy 20%
    }));
  };

  const acSeats = generateSeats('AC', 40);
  const nonAcSeats = generateSeats('Non-AC', 60);

  const currentSeats = selectedRoom === 'AC' ? acSeats : nonAcSeats;

  const plans = [
    { id: 'Basic', name: 'Morning/Night', price: 600 },
    { id: 'Standard', name: 'Evening', price: 800 },
    { id: 'FullDay', name: 'Full Day', price: 1200 },
  ];

  const handleSeatClick = (seat) => {
    if (seat.status === 'occupied') return;
    setSelectedSeat(seat);
  };

  const handleBooking = () => {
    alert(`Booking Confirmed!\n\nSeat: ${selectedSeat.label} (${selectedRoom})\nPlan: ${selectedPlan}\nAmount: ₹${plans.find(p => p.id === selectedPlan).price}`);
  };

  return (
    <>
      <Helmet>
        <title>Book Your Seat | KD Library</title>
        <meta name="description" content="Select your preferred seat and plan at KD Library. Live seat availability." />
      </Helmet>

      <div className="min-h-screen bg-gray-50 pb-20">
        {/* Header */}
        <section className="bg-primary text-white py-12 text-center">
          <h1 className="text-3xl font-bold">Select Your Seat</h1>
          <p className="text-gray-300">Choose your comfort zone</p>
        </section>

        <div className="container mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Selection Area */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Room Toggle */}
            <div className="bg-white p-4 rounded-xl shadow-sm flex justify-center gap-4">
              <button
                onClick={() => { setSelectedRoom('AC'); setSelectedSeat(null); }}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedRoom === 'AC' 
                    ? 'bg-primary text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                AC Room
              </button>
              <button
                onClick={() => { setSelectedRoom('NON-AC'); setSelectedSeat(null); }}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedRoom === 'NON-AC' 
                    ? 'bg-primary text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Non-AC Room
              </button>
            </div>

            {/* Legend */}
            <div className="flex justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-white border border-gray-300"></div>
                <span>Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-accent text-white flex items-center justify-center">
                   <User size={12} />
                </div>
                <span>Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-gray-300 cursor-not-allowed"></div>
                <span>Occupied</span>
              </div>
            </div>

            {/* Seat Grid */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
               <div className="text-center mb-6 text-gray-400 text-sm tracking-widest uppercase">
                  Entry Door (Front)
               </div>
               <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 gap-3 sm:gap-4">
                  {currentSeats.map((seat) => (
                    <motion.button
                      key={seat.id}
                      onClick={() => handleSeatClick(seat)}
                      whileHover={seat.status === 'available' ? { scale: 1.1 } : {}}
                      whileTap={seat.status === 'available' ? { scale: 0.95 } : {}}
                      className={`relative aspect-square rounded-lg flex items-center justify-center text-xs sm:text-sm font-medium transition-colors ${
                        seat.status === 'occupied'
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : selectedSeat?.id === seat.id
                          ? 'bg-accent text-white shadow-lg ring-2 ring-accent ring-offset-2'
                          : 'bg-white border border-gray-300 text-gray-600 hover:border-accent hover:text-accent'
                      }`}
                      disabled={seat.status === 'occupied'}
                    >
                      {seat.status === 'occupied' && <span className="absolute inset-0 flex items-center justify-center bg-gray-200/50">X</span>}
                      {seat.label}
                    </motion.button>
                  ))}
               </div>
            </div>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-24 border border-gray-100">
              <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                <Info size={20} /> Booking Summary
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">Select Plan</label>
                  <div className="space-y-2">
                    {plans.map((plan) => (
                      <div 
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan.id)}
                        className={`p-3 rounded-lg border cursor-pointer flex justify-between items-center transition-all ${
                          selectedPlan === plan.id 
                            ? 'border-accent bg-accent/5 ring-1 ring-accent' 
                            : 'border-gray-200 hover:border-accent/50'
                        }`}
                      >
                         <span className="text-sm font-medium text-primary">{plan.name}</span>
                         <span className="font-bold text-primary">₹{plan.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Room Type</span>
                    <span className="font-medium text-primary">{selectedRoom} Hall</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Seat Number</span>
                    <span className="font-medium text-accent">
                      {selectedSeat ? selectedSeat.label : 'None selected'}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t border-gray-100 pt-3">
                    <span className="text-primary">Total</span>
                    <span className="text-primary">
                      ₹{plans.find(p => p.id === selectedPlan).price}
                    </span>
                  </div>
                </div>

                <button
                  disabled={!selectedSeat}
                  onClick={handleBooking}
                  className={`w-full py-3 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                    selectedSeat 
                      ? 'bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl hover:-translate-y-0.5' 
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Check size={20} />
                  Confirm Booking
                </button>
                {!selectedSeat && (
                   <p className="text-xs text-red-500 text-center">Please select a seat to proceed</p>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Booking;
