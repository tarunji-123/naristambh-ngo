import React, { useState } from 'react';
import { ArrowRight, Heart, Users, BookOpen, Handshake } from 'lucide-react';
import DonationForm from './common/DonationForm';
import VolunteerForm from './common/VolunteerForm';

const Hero = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);

  const stats = [
    { icon: Users, value: '15,000+', label: 'Lives Impacted' },
    { icon: BookOpen, value: '25+', label: 'Active Programs' },
    { icon: Heart, value: '500+', label: 'Volunteers' },
    { icon: Handshake, value: '50+', label: 'Partner NGOs' },
  ];

  return (
    <section id="home" className="relative pt-16 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg"
          alt="Women empowerment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/70 to-gray-900/60"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="min-h-screen flex items-center">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-emerald-100/90 backdrop-blur-sm text-emerald-800 rounded-full text-sm font-semibold mb-6">
              <Heart className="w-4 h-4 mr-2" fill="currentColor" />
              Empowering Women • Supporting Children • Building Communities
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Transforming Lives,
              <br />
              <span className="text-emerald-400">Building Hope</span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8 max-w-3xl">
              Naristambh Foundation is dedicated to empowering women through education, 
              healthcare, and vocational training while creating opportunities for 
              underprivileged children across India.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="group bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center" onClick={() => setIsDonationOpen(true)}>
                Make a Donation
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center" onClick={() => setIsVolunteerOpen(true)}>
                Volunteer With Us
                <Users className="ml-2 h-5 w-5" />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <div className="flex items-center mb-2">
                    <stat.icon className="h-5 w-5 text-emerald-400 mr-2" />
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                  </div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
      <DonationForm
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        programTitle="Donation"
      />
      <VolunteerForm
        isOpen={isVolunteerOpen}
        onClose={() => setIsVolunteerOpen(false)}
        programTitle="Volunteer"
      />
    </section>
  );
};

export default Hero;