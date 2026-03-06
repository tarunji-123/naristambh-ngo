import React, { useState } from "react";
import {
  Users,
  BookOpen,
  Home,
  Heart,
  Shield,
  Smile,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import DonationForm from "../components/common/DonationForm";
import VolunteerForm from "../components/common/VolunteerForm";

const ChildWelfareProgram = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);

  const services = [
    {
      icon: BookOpen,
      title: "Non-Formal Education",
      description:
        "Flexible learning programs for street and working children who cannot attend regular schools.",
      beneficiaries: "2,500+ children",
      color: "from-theme-dark-yellow to-theme-orange",
    },
    {
      icon: Home,
      title: "Shelter & Care",
      description:
        "Safe residential facilities providing food, clothing, and emotional support.",
      beneficiaries: "500+ children",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: Heart,
      title: "Healthcare Support",
      description:
        "Regular health check-ups, vaccinations, and medical treatment for children.",
      beneficiaries: "3,000+ children",
      color: "from-red-500 to-pink-600",
    },
    {
      icon: Shield,
      title: "Child Protection",
      description:
        "Legal support and advocacy for children facing abuse, exploitation, or trafficking.",
      beneficiaries: "800+ cases",
      color: "from-purple-500 to-indigo-600",
    },
  ];

  const programs = [
    {
      title: "Street Children Rehabilitation",
      description:
        "Comprehensive program to rescue, rehabilitate, and reintegrate street children into society.",
      image:
        "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg",
      features: [
        "Rescue Operations",
        "Counseling",
        "Skill Training",
        "Family Reunification",
      ],
    },
    {
      title: "Child Labor Prevention",
      description:
        "Working to eliminate child labor by providing education and supporting families.",
      image:
        "https://images.pexels.com/photos/8134848/pexels-photo-8134848.jpeg",
      features: [
        "Awareness Campaigns",
        "Family Support",
        "School Enrollment",
        "Legal Action",
      ],
    },
    {
      title: "Girl Child Empowerment",
      description:
        "Special focus on girl children through education, health, and protection programs.",
      image:
        "https://images.pexels.com/photos/6646924/pexels-photo-6646924.jpeg",
      features: [
        "Education Support",
        "Health Care",
        "Life Skills",
        "Leadership Training",
      ],
    },
  ];

  const stats = [
    { number: "8,500+", label: "Children Supported", icon: Users },
    { number: "150", label: "Learning Centers", icon: BookOpen },
    { number: "95%", label: "School Enrollment", icon: Smile },
    { number: "25", label: "Shelter Homes", icon: Home },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg"
            alt="Children learning"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/60 to-gray-900/50"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-theme-light-yellow/20 backdrop-blur-sm text-theme-yellow rounded-full text-sm font-semibold mb-6">
              <Users className="w-4 h-4 mr-2" />
              Child Welfare Program
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Every Child Deserves
              <span className="text-theme-yellow block">A Bright Future</span>
            </h1>
            <p className="text-xl text-theme-light-yellow max-w-3xl mx-auto mb-8">
              We support street and working children from deprived sections of
              society with non-formal education, healthcare, shelter, and
              protection services to ensure their holistic development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsDonationOpen(true)}
                className="bg-gradient-to-r from-theme-orange to-theme-dark-yellow text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center"
              >
                <Heart className="w-5 h-5 mr-2" fill="currentColor" />
                Support Children
              </button>
              <button
                onClick={() => setIsVolunteerOpen(true)}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                <Users className="w-5 h-5 mr-2" />
                Volunteer with Kids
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

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Child{" "}
              <span className="text-theme-orange">Welfare Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive support system ensuring every child gets the care,
              education, and protection they deserve.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${service.color} rounded-lg flex items-center justify-center mb-4`}
                >
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {service.description}
                </p>
                <div className="text-theme-orange font-semibold text-sm">
                  {service.beneficiaries}
                </div>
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
              Specialized <span className="text-theme-orange">Programs</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Targeted interventions addressing specific challenges faced by
              vulnerable children.
            </p>
          </div>
          <div className="space-y-12">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-80 object-cover rounded-xl shadow-lg"
                  />
                </div>
                <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {program.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center text-theme-orange"
                      >
                        <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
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
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Transformation Story
            </h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <blockquote className="text-lg text-gray-700 leading-relaxed mb-6">
                "I was working at a tea stall when I was 10 years old.
                Naristambh Foundation found me and enrolled me in their
                non-formal education program. They provided me with books,
                uniform, and even helped my family financially so I didn't have
                to work. Today, I'm in 12th grade and dream of becoming a
                teacher to help other children like me."
              </blockquote>
              <div className="flex items-center mb-6">
                <img
                  src="https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg"
                  alt="Success story"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <div className="font-semibold text-gray-900">Ravi Kumar</div>
                  <div className="text-gray-600">Student, Age 17</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center text-theme-orange">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span className="font-semibold">
                    From Child Labor to School
                  </span>
                </div>
                <div className="flex items-center text-blue-600">
                  <BookOpen className="w-5 h-5 mr-2" />
                  <span className="font-semibold">12th Grade Student</span>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/8134848/pexels-photo-8134848.jpeg"
                alt="Child success"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-theme-orange to-theme-dark-yellow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Give Every Child a Chance
          </h2>
          <p className="text-xl text-theme-light-yellow mb-8">
            Your support can transform a child's life from despair to hope, from
            poverty to possibility.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsDonationOpen(true)}
              className="bg-white text-theme-orange px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
            >
              Sponsor a Child
            </button>
            <button
              onClick={() => setIsVolunteerOpen(true)}
              className="bg-theme-dark-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-theme-dark-orange transition-all"
            >
              Volunteer with Children
            </button>
          </div>
        </div>
      </section>

      <DonationForm
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        programTitle="Child Welfare"
      />
      <VolunteerForm
        isOpen={isVolunteerOpen}
        onClose={() => setIsVolunteerOpen(false)}
        programTitle="Child Welfare"
      />
    </div>
  );
};

export default ChildWelfareProgram;
