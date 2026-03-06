import React, { useState } from "react";
import {
  Users,
  Target,
  Award,
  Globe,
  Heart,
  Leaf,
  Shield,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import DonationForm from "../components/common/DonationForm";
import VolunteerForm from "../components/common/VolunteerForm";

const AboutPage = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);

  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description: "People-first programs built with dignity and care.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Long-term, community-led change over short-term fixes.",
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "Transparent governance and accountable delivery.",
    },
    {
      icon: Globe,
      title: "Inclusivity",
      description: "Equity across gender, caste, and economic backgrounds.",
    },
  ];

  const milestones = [
    {
      year: "2016",
      text: "Foundation registered; pilot education centers launched.",
    },
    { year: "2018", text: "Healthcare and legal awareness initiatives added." },
    {
      year: "2021",
      text: "Women entrepreneurship and mentorship network scaled.",
    },
    { year: "2024", text: "Impact crossed 30,000 lives across 4 states." },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/6646919/pexels-photo-6646919.jpeg"
            alt="About Naristambh"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/60 to-gray-900/50"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-theme-light-yellow/20 backdrop-blur-sm text-theme-yellow rounded-full text-sm font-semibold mb-6">
              <Users className="w-4 h-4 mr-2" />
              About Us
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Naristambh Foundation
            </h1>
            <p className="text-xl text-theme-light-yellow max-w-3xl mx-auto">
              Empowering women and children through education, healthcare, and
              livelihoods.
            </p>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Who We Are</h2>
              <p className="text-gray-700 leading-relaxed">
                We are a non-profit organisation committed to creating
                opportunities for women and children from underserved
                communities. Our model blends education, health access,
                protection, and income generation to enable dignified,
                independent lives.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[Target, Award, Users, Globe].map((Icon, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-theme-dark-yellow to-theme-orange flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {idx === 0
                          ? "Mission-led"
                          : idx === 1
                            ? "Evidence-based"
                            : idx === 2
                              ? "Community Driven"
                              : "Statewide Reach"}
                      </div>
                      <div className="text-sm text-gray-600">
                        {idx === 0
                          ? "Clear outcomes in learning, health, and income."
                          : idx === 1
                            ? "Programs measured and iterated for impact."
                            : idx === 2
                              ? "Local leadership and volunteer networks."
                              : "Growing footprint with strong partnerships."}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-theme-light-yellow/50 to-theme-yellow/50 p-8 rounded-2xl border">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Values
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {values.map((v, i) => (
                  <div
                    key={i}
                    className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-theme-dark-yellow to-theme-orange flex items-center justify-center mb-3">
                      <v.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="font-semibold text-gray-900">{v.title}</div>
                    <div className="text-sm text-gray-600">{v.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Our Journey
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 -ml-0.5 top-0 bottom-0 w-1 bg-gradient-to-b from-theme-dark-yellow to-theme-orange rounded"></div>
            <div className="space-y-12">
              {milestones.map((m, i) => (
                <div
                  key={i}
                  className={`relative grid md:grid-cols-2 gap-8 items-center ${i % 2 === 0 ? "" : "md:grid-flow-col-dense"}`}
                >
                  <div
                    className={`md:${i % 2 === 0 ? "pr-10" : "col-start-2 pl-10"}`}
                  >
                    <div className="bg-white rounded-xl p-6 shadow-md">
                      <div className="text-theme-orange font-semibold mb-2">
                        {m.year}
                      </div>
                      <div className="text-gray-800 font-medium">{m.text}</div>
                    </div>
                  </div>
                  <div
                    className={`hidden md:block ${i % 2 === 0 ? "" : "col-start-1"}`}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-theme-orange to-theme-dark-yellow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Be Part of Our Story
          </h2>
          <p className="text-lg text-theme-light-yellow mb-8">
            Support programs that change lives every day.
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
              Volunteer <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </section>

      <DonationForm
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        programTitle="About Naristambh"
      />
      <VolunteerForm
        isOpen={isVolunteerOpen}
        onClose={() => setIsVolunteerOpen(false)}
        programTitle="About Naristambh"
      />
    </div>
  );
};

export default AboutPage;
