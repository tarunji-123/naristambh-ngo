import React, { useState } from "react";
import {
  Wrench,
  Cpu,
  Scissors,
  Palette,
  Users,
  Building2,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import DonationForm from "../components/common/DonationForm";
import VolunteerForm from "../components/common/VolunteerForm";

const VocationalTrainingProgram = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);

  const trades = [
    {
      icon: Scissors,
      title: "Tailoring & Fashion",
      description: "Pattern making, stitching, and salon basics.",
    },
    {
      icon: Cpu,
      title: "IT & Digital",
      description: "Computer basics, MS Office, and digital marketing.",
    },
    {
      icon: Palette,
      title: "Design & Crafts",
      description: "Handicrafts, graphic design fundamentals, branding.",
    },
    {
      icon: Wrench,
      title: "Electric & Repair",
      description: "Home wiring safety, appliance diagnostics.",
    },
  ];

  const stats = [
    { number: "6,400+", label: "Youth Trained" },
    { number: "78%", label: "Placed/Entrepreneurs" },
    { number: "30", label: "Training Hubs" },
    { number: "120+", label: "Hiring Partners" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3184312/pexels-photo-3184312.jpeg"
            alt="Vocational Training"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/60 to-gray-900/50"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-theme-light-yellow/20 backdrop-blur-sm text-theme-yellow rounded-full text-sm font-semibold mb-6">
              <Building2 className="w-4 h-4 mr-2" />
              Vocational Training Program
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Skills to Earn,
              <span className="text-theme-yellow block">
                Confidence to Lead
              </span>
            </h1>
            <p className="text-xl text-theme-light-yellow max-w-3xl mx-auto mb-8">
              Market-aligned training with placement support for sustainable
              livelihoods.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsDonationOpen(true)}
                className="bg-gradient-to-r from-theme-orange to-theme-dark-orange text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
              >
                Sponsor Training
              </button>
              <button
                onClick={() => setIsVolunteerOpen(true)}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                <Users className="w-5 h-5 mr-2" /> Mentor a Batch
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
                <div className="w-16 h-16 bg-gradient-to-r from-theme-dark-yellow to-theme-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{i + 1}</span>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {s.number}
                </div>
                <div className="text-gray-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trades */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trending <span className="text-theme-orange">Trades</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hands-on, industry-led courses with certification.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trades.map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-theme-dark-yellow to-theme-orange rounded-lg flex items-center justify-center mb-4">
                  <t.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {t.title}
                </h3>
                <p className="text-gray-600 text-sm">{t.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-gradient-to-r from-theme-light-yellow/50 to-theme-yellow/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                From Training to Career
              </h2>
              <blockquote className="text-lg text-gray-700 leading-relaxed mb-6">
                "After completing the IT program, I landed my first job and now
                support my family."
              </blockquote>
              <div className="flex items-center text-theme-orange">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="font-semibold">Placed with Dignity</span>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184312/pexels-photo-3184312.jpeg"
                alt="Vocational success"
                className="w-full h-96 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-theme-orange to-theme-dark-orange">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Build Skills. Build Futures.
          </h2>
          <p className="text-xl text-theme-light-yellow mb-8">
            Enable training, mentorship, and job placements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsDonationOpen(true)}
              className="bg-white text-theme-orange px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
            >
              Donate
            </button>
            <button
              onClick={() => setIsVolunteerOpen(true)}
              className="bg-theme-dark-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-theme-dark-orange transition-all flex items-center justify-center"
            >
              Mentor Now <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </section>

      <DonationForm
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        programTitle="Vocational Training"
      />
      <VolunteerForm
        isOpen={isVolunteerOpen}
        onClose={() => setIsVolunteerOpen(false)}
        programTitle="Vocational Training"
      />
    </div>
  );
};

export default VocationalTrainingProgram;
