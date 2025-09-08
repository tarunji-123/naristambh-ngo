import React, { useState } from 'react';
import { Users, Heart, Handshake, Gift, Megaphone, CheckCircle, ArrowRight } from 'lucide-react';
import DonationForm from '../components/common/DonationForm';
import VolunteerForm from '../components/common/VolunteerForm';

const GetInvolved = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);

  const ways = [
    { icon: Heart, title: 'Donate', text: 'Support a program, sponsor a child, or give monthly.' },
    { icon: Users, title: 'Volunteer', text: 'Mentor, teach, conduct health camps, or support events.' },
    { icon: Handshake, title: 'Partner', text: 'CSR partnerships and program collaborations.' },
    { icon: Megaphone, title: 'Advocate', text: 'Spread the word and mobilize your community.' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg" alt="Get involved" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-green-100/20 backdrop-blur-sm text-green-200 rounded-full text-sm font-semibold mb-6">Get Involved</div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Your Support, Their Future</h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">Join our mission to empower women and children across India.</p>
        </div>
      </section>

      {/* Ways to support */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ways.map((w, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4">
                  <w.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-lg font-semibold text-gray-900 mb-2">{w.title}</div>
                <p className="text-gray-600">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Callouts */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md border">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Sponsor Essentials</h3>
              <p className="text-gray-700 mb-6">Provide learning kits, nutrition, and health checkups for children.</p>
              <button onClick={() => setIsDonationOpen(true)} className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center justify-center">Donate <ArrowRight className="w-4 h-4 ml-2" /></button>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-md border">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Volunteer Your Skills</h3>
              <p className="text-gray-700 mb-6">Teach, mentor, or host a workshop for our beneficiaries.</p>
              <button onClick={() => setIsVolunteerOpen(true)} className="px-6 py-3 bg-white border border-emerald-600 text-emerald-700 rounded-lg hover:bg-emerald-50 transition-all">Apply</button>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-md border">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Corporate Partnerships</h3>
              <p className="text-gray-700 mb-6">Engage your teams through CSR, payroll giving, and volunteering.</p>
              <a href="#contact" className="px-6 py-3 bg-white border border-emerald-600 text-emerald-700 rounded-lg hover:bg-emerald-50 transition-all inline-flex items-center">Contact Us <ArrowRight className="w-4 h-4 ml-2" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Take the First Step Today</h2>
          <p className="text-lg text-green-100 mb-8">Your time and generosity power our work.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setIsDonationOpen(true)} className="bg-white text-emerald-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105">Donate</button>
            <button onClick={() => setIsVolunteerOpen(true)} className="bg-emerald-700 text-white px-8 py-4 rounded-full font-semibold hover:bg-emerald-800 transition-all">Volunteer</button>
          </div>
        </div>
      </section>

      <DonationForm isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} programTitle="Get Involved" />
      <VolunteerForm isOpen={isVolunteerOpen} onClose={() => setIsVolunteerOpen(false)} programTitle="Get Involved" />
    </div>
  );
};

export default GetInvolved;


