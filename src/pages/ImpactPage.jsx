import React, { useState } from "react";
import {
  TrendingUp,
  Users,
  Heart,
  BookOpen,
  Home,
  Award,
  Target,
  CheckCircle,
} from "lucide-react";
import DonationForm from "../components/common/DonationForm";
import VolunteerForm from "../components/common/VolunteerForm";

const ImpactPage = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);

  const metrics = [
    {
      icon: Users,
      label: "Women Empowered",
      value: "15,247",
      desc: "Trained and supported across programs",
    },
    {
      icon: BookOpen,
      label: "Children Educated",
      value: "8,500",
      desc: "Re-enrolled and retained in school",
    },
    {
      icon: Heart,
      label: "Healthcare Services",
      value: "12,000",
      desc: "Consultations and health sessions",
    },
    {
      icon: Home,
      label: "Communities Reached",
      value: "150",
      desc: "Active program locations",
    },
    {
      icon: TrendingUp,
      label: "Jobs Created",
      value: "2,300",
      desc: "Employment and micro-enterprises",
    },
    {
      icon: Award,
      label: "Success Rate",
      value: "95%",
      desc: "Participants with improved outcomes",
    },
  ];

  const focus = [
    {
      title: "Education Outcomes",
      text: "Bridge learning, STEM, and readiness lead to 92% retention.",
    },
    {
      title: "Health Outcomes",
      text: "Maternal and child health indicators improved by 30%.",
    },
    {
      title: "Income Outcomes",
      text: "Average household income rose by 68% post-training.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7551659/pexels-photo-7551659.jpeg"
            alt="Impact"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/60 to-gray-900/50"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-theme-light-yellow/20 backdrop-blur-sm text-theme-yellow rounded-full text-sm font-semibold mb-6">
            Our Impact
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Measured Change, Real Lives
          </h1>
          <p className="text-xl text-theme-light-yellow max-w-3xl mx-auto">
            Explore the scale and depth of our work across communities.
          </p>
        </div>
      </section>

      {/* Metrics grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {metrics.map((m, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-theme-dark-yellow to-theme-orange rounded-full flex items-center justify-center mb-6">
                  <m.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {m.value}
                </div>
                <div className="text-xl font-semibold text-gray-800 mb-3">
                  {m.label}
                </div>
                <p className="text-gray-600">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep dive sections */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              What The Data Shows
            </h2>
            <p className="text-gray-600">
              Longer-form insights into our outcomes and learnings.
            </p>
          </div>
          <div className="space-y-8">
            {focus.map((f, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 md:p-10 shadow-sm border"
              >
                <div className="flex items-center mb-4">
                  <CheckCircle className="w-5 h-5 text-theme-orange mr-2" />
                  <h3 className="text-2xl font-bold text-gray-900">
                    {f.title}
                  </h3>
                </div>
                <p className="text-gray-700 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-theme-orange to-theme-dark-yellow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Scale Our Impact
          </h2>
          <p className="text-lg text-theme-light-yellow mb-8">
            Your contribution helps us reach more families with life-changing
            support.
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
              className="bg-theme-dark-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-theme-dark-orange transition-all"
            >
              Volunteer
            </button>
          </div>
        </div>
      </section>

      <DonationForm
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        programTitle="Impact"
      />
      <VolunteerForm
        isOpen={isVolunteerOpen}
        onClose={() => setIsVolunteerOpen(false)}
        programTitle="Impact"
      />
    </div>
  );
};

export default ImpactPage;
