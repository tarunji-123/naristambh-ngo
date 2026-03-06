import React, { useState } from 'react';
import { Shield, Scale, Users, FileText, Megaphone, Gavel, CheckCircle, ArrowRight } from 'lucide-react';
import DonationForm from '../components/common/DonationForm';
import VolunteerForm from '../components/common/VolunteerForm';

const LegalAwarenessProgram = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);

  const services = [
    { icon: Megaphone, title: 'Rights Awareness', description: 'Workshops on women and child rights, 1098/181 helpline usage.' },
    { icon: FileText, title: 'Legal Aid', description: 'Documentation support, FIR guidance, and case referrals.' },
    { icon: Gavel, title: 'Mediation', description: 'Community mediation and support for amicable resolutions.' },
    { icon: Scale, title: 'Policy Advocacy', description: 'Campaigns to strengthen protection laws and implementation.' },
  ];

  const stats = [
    { number: '20,000+', label: 'People Reached' },
    { number: '1,200+', label: 'Cases Supported' },
    { number: '85%', label: 'Resolution Rate' },
    { number: '60+', label: 'Legal Clinics' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg"
            alt="Legal Awareness"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/60 to-gray-900/50"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-amber-100/20 backdrop-blur-sm text-amber-200 rounded-full text-sm font-semibold mb-6">
              <Shield className="w-4 h-4 mr-2" />
              Legal Awareness & Aid Program
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Know Your Rights,
              <span className="text-amber-300 block">Access Justice</span>
            </h1>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto mb-8">
              Legal literacy and community-based support to protect women and children from exploitation and abuse.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => setIsDonationOpen(true)} className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105">Support Legal Aid</button>
              <button onClick={() => setIsVolunteerOpen(true)} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all flex items-center justify-center">
                <Users className="w-5 h-5 mr-2" /> Volunteer as Paralegal
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Scale className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{s.number}</div>
                <div className="text-gray-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How We <span className="text-amber-600">Help</span></h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">From awareness to resolution, we stand with communities.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((srv, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-600 rounded-lg flex items-center justify-center mb-4">
                  <srv.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{srv.title}</h3>
                <p className="text-gray-600 text-sm">{srv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img src="https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg" alt="Legal help" className="w-full h-96 object-cover rounded-xl shadow-lg" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Justice Restored</h2>
              <blockquote className="text-lg text-gray-700 leading-relaxed mb-6">
                "With counselling and legal aid, I secured child support and a safe environment for my kids."
              </blockquote>
              <div className="flex items-center text-amber-600">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="font-semibold">Case Resolved with Dignity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stand for Justice</h2>
          <p className="text-xl text-amber-100 mb-8">Help us expand legal literacy and access to support.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setIsDonationOpen(true)} className="bg-white text-amber-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105">Donate</button>
            <button onClick={() => setIsVolunteerOpen(true)} className="bg-orange-700 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-800 transition-all flex items-center justify-center">Join as Paralegal <ArrowRight className="w-4 h-4 ml-1" /></button>
          </div>
        </div>
      </section>

      <DonationForm isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} programTitle="Legal Awareness & Aid" />
      <VolunteerForm isOpen={isVolunteerOpen} onClose={() => setIsVolunteerOpen(false)} programTitle="Legal Awareness & Aid" />
    </div>
  );
};

export default LegalAwarenessProgram;


