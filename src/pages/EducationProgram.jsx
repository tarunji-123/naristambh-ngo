import React, { useState } from "react";
import {
  BookOpen,
  Users,
  Award,
  Target,
  ArrowRight,
  Heart,
  CheckCircle,
} from "lucide-react";
import DonationForm from "../components/common/DonationForm";
import VolunteerForm from "../components/common/VolunteerForm";

const EducationProgram = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);

  const features = [
    {
      icon: BookOpen,
      title: "Skill Development Centers",
      description:
        "Modern training facilities equipped with latest technology and expert instructors.",
    },
    {
      icon: Users,
      title: "Community Outreach",
      description:
        "Mobile education units reaching remote villages and underserved communities.",
    },
    {
      icon: Award,
      title: "Certification Programs",
      description:
        "Government recognized certificates to enhance employment opportunities.",
    },
    {
      icon: Target,
      title: "Job Placement",
      description:
        "Direct partnerships with employers for guaranteed job placements.",
    },
  ];

  const stats = [
    { number: "5,247", label: "Women Trained", icon: Users },
    { number: "85%", label: "Job Placement Rate", icon: Target },
    { number: "25", label: "Training Centers", icon: BookOpen },
    { number: "150+", label: "Skill Programs", icon: Award },
  ];

  const programs = [
    {
      title: "Tailoring & Fashion Design",
      description:
        "Comprehensive training in garment making, fashion design, and entrepreneurship.",
      image:
        "https://images.pexels.com/photos/7551659/pexels-photo-7551659.jpeg",
      duration: "6 months",
      participants: "200+ women",
    },
    {
      title: "Computer Literacy",
      description:
        "Basic to advanced computer skills, digital literacy, and online business training.",
      image:
        "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg",
      duration: "4 months",
      participants: "150+ women",
    },
    {
      title: "Beauty & Wellness",
      description:
        "Professional beauty courses, spa therapy, and wellness center management.",
      image:
        "https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg",
      duration: "3 months",
      participants: "100+ women",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/8134848/pexels-photo-8134848.jpeg"
            alt="Women learning"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/60 to-gray-900/50"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-theme-light-yellow/20 backdrop-blur-sm text-theme-yellow rounded-full text-sm font-semibold mb-6">
              <BookOpen className="w-4 h-4 mr-2" />
              Education & Vocational Training Program
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Empowering Women Through
              <span className="text-theme-yellow block">
                Education & Skills
              </span>
            </h1>
            <p className="text-xl text-theme-light-yellow max-w-3xl mx-auto mb-8">
              We establish educational institutions and vocational training
              centers to provide women with the skills and knowledge they need
              to become financially independent and confident leaders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsDonationOpen(true)}
                className="bg-gradient-to-r from-theme-orange to-theme-dark-yellow text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center"
              >
                <Heart className="w-5 h-5 mr-2" />
                Support This Program
              </button>
              <button
                onClick={() => setIsVolunteerOpen(true)}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                <Users className="w-5 h-5 mr-2" />
                Volunteer as Trainer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-theme-dark-yellow to-theme-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How We Make a{" "}
              <span className="text-theme-orange">Difference</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive approach ensures sustainable impact and
              long-term success for every participant.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-theme-dark-yellow to-theme-orange rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Training <span className="text-theme-orange">Programs</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized courses designed to meet market demands and create
              sustainable livelihoods.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
              >
                <div className="relative h-48">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-sm opacity-90">{program.duration}</div>
                    <div className="text-sm opacity-90">
                      {program.participants}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{program.description}</p>
                  <button className="text-theme-orange font-semibold hover:text-theme-dark-orange transition-colors flex items-center">
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Story */}
      <section className="py-20 bg-gradient-to-r from-theme-light-yellow/50 to-theme-yellow/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Success Story
              </h2>
              <blockquote className="text-lg text-gray-700 leading-relaxed mb-6">
                "After completing the tailoring course at Naristambh Foundation,
                I started my own boutique. Today, I employ 5 other women from my
                community and we collectively earn enough to support our
                families with dignity. The training didn't just teach me skills
                - it gave me confidence and a new identity as an entrepreneur."
              </blockquote>
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/8134848/pexels-photo-8134848.jpeg"
                  alt="Success story"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <div className="font-semibold text-gray-900">Sunita Devi</div>
                  <div className="text-gray-600">Boutique Owner, Delhi</div>
                </div>
              </div>
              <div className="mt-6 flex items-center space-x-4">
                <div className="flex items-center text-theme-orange">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span className="font-semibold">₹25,000/month income</span>
                </div>
                <div className="flex items-center text-theme-orange">
                  <Users className="w-5 h-5 mr-2" />
                  <span className="font-semibold">5 women employed</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/7551659/pexels-photo-7551659.jpeg"
                alt="Success story"
                className="w-full h-96 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-theme-orange to-theme-dark-yellow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Help Us Empower More Women
          </h2>
          <p className="text-xl text-theme-light-yellow mb-8">
            Your support can transform lives and create sustainable change in
            communities across India.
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
              className="bg-theme-dark-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-theme-dark-orange transition-all"
            >
              Become a Volunteer
            </button>
          </div>
        </div>
      </section>

      <DonationForm
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        programTitle="Education & Vocational Training"
      />
      <VolunteerForm
        isOpen={isVolunteerOpen}
        onClose={() => setIsVolunteerOpen(false)}
        programTitle="Education & Vocational Training"
      />
    </div>
  );
};

export default EducationProgram;
