import React, { useState } from "react";
import {
  Users,
  Sparkles,
  Award,
  Heart,
  Briefcase,
  Target,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import DonationForm from "../components/common/DonationForm";
import VolunteerForm from "../components/common/VolunteerForm";

const WomenEmpowermentProgram = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);

  const pillars = [
    {
      icon: Sparkles,
      title: "Leadership Workshops",
      description:
        "Confidence building, public speaking, and decision-making training.",
      color: "from-pink-500 to-rose-600",
    },
    {
      icon: Briefcase,
      title: "Entrepreneurship",
      description:
        "Mentorship, seed funding access, and business coaching for women-led ventures.",
      color: "from-theme-dark-yellow to-theme-orange",
    },
    {
      icon: Award,
      title: "Scholarships",
      description:
        "Merit and need-based scholarships for higher studies and certifications.",
      color: "from-indigo-500 to-blue-600",
    },
    {
      icon: Target,
      title: "Placement Support",
      description:
        "Job fairs, resume clinics, and interview preparation with partner companies.",
      color: "from-violet-500 to-purple-600",
    },
  ];

  const highlights = [
    { number: "7,200+", label: "Women Impacted", icon: Users },
    { number: "68%", label: "Income Growth", icon: Briefcase },
    { number: "320", label: "Mentors Onboard", icon: Award },
    { number: "40+", label: "Corporate Partners", icon: Target },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7551659/pexels-photo-7551659.jpeg"
            alt="Women Empowerment"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/60 to-gray-900/50"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-theme-light-yellow/20 backdrop-blur-sm text-theme-yellow rounded-full text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Women Empowerment Program
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Uplifting Women,
              <span className="text-theme-yellow block">
                Transforming Communities
              </span>
            </h1>
            <p className="text-xl text-theme-light-yellow max-w-3xl mx-auto mb-8">
              Skills, leadership, and opportunity pipelines that unlock women’s
              potential and dignity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsDonationOpen(true)}
                className="bg-gradient-to-r from-theme-orange to-theme-dark-yellow text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center"
              >
                <Heart className="w-5 h-5 mr-2" /> Support Women
              </button>
              <button
                onClick={() => setIsVolunteerOpen(true)}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                <Users className="w-5 h-5 mr-2" /> Become a Mentor
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {highlights.map((h, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-theme-dark-yellow to-theme-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <h.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {h.number}
                </div>
                <div className="text-gray-600">{h.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pillars of <span className="text-theme-orange">Empowerment</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine capacity-building with networks and finance to create
              lasting change.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((p, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${p.color} rounded-lg flex items-center justify-center mb-4`}
                >
                  <p.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {p.title}
                </h3>
                <p className="text-gray-600 text-sm">{p.description}</p>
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
                A Journey to Independence
              </h2>
              <blockquote className="text-lg text-gray-700 leading-relaxed mb-6">
                "With mentorship and a micro-grant, I opened a tailoring unit.
                Today, I manage a small team and pay school fees for my
                daughters."
              </blockquote>
              <div className="flex items-center text-theme-orange">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="font-semibold">Entrepreneurship Success</span>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg"
                alt="Empowerment story"
                className="w-full h-96 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-theme-orange to-theme-dark-yellow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Fuel Her Dreams
          </h2>
          <p className="text-xl text-theme-light-yellow mb-8">
            Your support creates pathways to leadership and livelihood.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsDonationOpen(true)}
              className="bg-white text-theme-orange px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
            >
              Donate Now
            </button>
            <button
              onClick={() => setIsVolunteerOpen(true)}
              className="bg-theme-dark-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-theme-dark-orange transition-all flex items-center justify-center"
            >
              Join as Volunteer <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </section>

      <DonationForm
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        programTitle="Women Empowerment"
      />
      <VolunteerForm
        isOpen={isVolunteerOpen}
        onClose={() => setIsVolunteerOpen(false)}
        programTitle="Women Empowerment"
      />
    </div>
  );
};

export default WomenEmpowermentProgram;
