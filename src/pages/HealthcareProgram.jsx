import React, { useState } from "react";
import {
  Heart,
  Stethoscope,
  Users,
  MapPin,
  Activity,
  Shield,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import DonationForm from "../components/common/DonationForm";
import VolunteerForm from "../components/common/VolunteerForm";

const HealthcareProgram = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);

  const services = [
    {
      icon: Stethoscope,
      title: "Primary Healthcare",
      description:
        "Basic medical consultations, health check-ups, and preventive care services.",
      image:
        "https://images.pexels.com/photos/6823567/pexels-photo-6823567.jpeg",
    },
    {
      icon: Heart,
      title: "Maternal Health",
      description:
        "Prenatal care, safe delivery assistance, and postnatal support for mothers.",
      image:
        "https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg",
    },
    {
      icon: Shield,
      title: "Child Immunization",
      description:
        "Complete vaccination programs and child health monitoring services.",
      image:
        "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg",
    },
    {
      icon: Activity,
      title: "Health Education",
      description:
        "Community awareness programs on hygiene, nutrition, and disease prevention.",
      image:
        "https://images.pexels.com/photos/6646924/pexels-photo-6646924.jpeg",
    },
  ];

  const stats = [
    { number: "12,000+", label: "Patients Treated", icon: Users },
    { number: "150", label: "Health Camps", icon: MapPin },
    { number: "25", label: "Mobile Clinics", icon: Activity },
    { number: "95%", label: "Recovery Rate", icon: Heart },
  ];

  const initiatives = [
    {
      title: "Mobile Health Clinics",
      description:
        "Bringing healthcare to remote villages with fully equipped medical vans.",
      impact: "5,000+ rural patients served",
      color: "from-theme-dark-yellow to-theme-orange",
    },
    {
      title: "Women's Health Camps",
      description:
        "Specialized health camps focusing on women's reproductive health and wellness.",
      impact: "3,500+ women screened",
      color: "from-purple-500 to-indigo-600",
    },
    {
      title: "Nutrition Programs",
      description:
        "Addressing malnutrition in children and pregnant women through targeted interventions.",
      impact: "2,000+ children supported",
      color: "from-theme-dark-yellow to-theme-orange",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/6823567/pexels-photo-6823567.jpeg"
            alt="Healthcare"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/60 to-gray-900/50"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-theme-light-yellow/20 backdrop-blur-sm text-theme-yellow rounded-full text-sm font-semibold mb-6">
              <Heart className="w-4 h-4 mr-2" />
              Healthcare & Wellness Program
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Healing Communities,
              <span className="text-theme-yellow block">Saving Lives</span>
            </h1>
            <p className="text-xl text-theme-light-yellow max-w-3xl mx-auto mb-8">
              We provide comprehensive healthcare services and health education
              to women and children, ensuring access to quality medical care
              regardless of economic status.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsDonationOpen(true)}
                className="bg-gradient-to-r from-theme-orange to-theme-dark-yellow text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center"
              >
                <Heart className="w-5 h-5 mr-2" fill="currentColor" />
                Support Healthcare
              </button>
              <button
                onClick={() => setIsVolunteerOpen(true)}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                <Stethoscope className="w-5 h-5 mr-2" />
                Volunteer as Medic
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

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Healthcare <span className="text-theme-orange">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive medical care and health education programs designed
              to improve community health outcomes.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
              >
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-1/2 p-6 flex flex-col justify-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-theme-dark-yellow to-theme-orange rounded-lg flex items-center justify-center mb-4">
                      <service.icon className="w-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <button className="text-theme-orange font-semibold hover:text-theme-dark-orange transition-colors flex items-center">
                      Learn More <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatives Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Special <span className="text-theme-orange">Initiatives</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Targeted programs addressing specific health challenges in
              underserved communities.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {initiatives.map((initiative, index) => (
              <div
                key={index}
                className="relative bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <div
                  className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${initiative.color} rounded-t-xl`}
                ></div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {initiative.title}
                </h3>
                <p className="text-gray-600 mb-6">{initiative.description}</p>
                <div className="flex items-center text-theme-orange">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span className="font-semibold">{initiative.impact}</span>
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
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg"
                alt="Healthcare success"
                className="w-full h-96 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Life-Saving Impact
              </h2>
              <blockquote className="text-lg text-gray-700 leading-relaxed mb-6">
                "When I was pregnant with my second child, the nearest hospital
                was 50km away. Naristambh Foundation's mobile clinic came to our
                village every month. They provided me with regular check-ups,
                medicines, and even assisted during delivery. Today, both my
                children are healthy, and I've learned so much about nutrition
                and hygiene that I share with other mothers in my community."
              </blockquote>
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/8134848/pexels-photo-8134848.jpeg"
                  alt="Success story"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <div className="font-semibold text-gray-900">
                    Meera Sharma
                  </div>
                  <div className="text-gray-600">Mother of Two, Rajasthan</div>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="flex items-center text-theme-orange">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span className="font-semibold">Safe Delivery</span>
                </div>
                <div className="flex items-center text-blue-600">
                  <Heart className="w-5 h-5 mr-2" />
                  <span className="font-semibold">Healthy Children</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-theme-orange to-theme-dark-yellow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Help Us Save More Lives
          </h2>
          <p className="text-xl text-theme-light-yellow mb-8">
            Your contribution can provide life-saving healthcare to those who
            need it most.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsDonationOpen(true)}
              className="bg-white text-theme-orange px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
            >
              Donate for Healthcare
            </button>
            <button
              onClick={() => setIsVolunteerOpen(true)}
              className="bg-theme-dark-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-theme-dark-orange transition-all"
            >
              Join Our Medical Team
            </button>
          </div>
        </div>
      </section>

      <DonationForm
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        programTitle="Healthcare & Wellness"
      />
      <VolunteerForm
        isOpen={isVolunteerOpen}
        onClose={() => setIsVolunteerOpen(false)}
        programTitle="Healthcare & Wellness"
      />
    </div>
  );
};

export default HealthcareProgram;
