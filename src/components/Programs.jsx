import React, { useState } from "react";
import { BookOpen, Heart, Users, Sparkles, Scale, Wrench } from "lucide-react";
import DonationForm from "./common/DonationForm";

const Programs = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const programs = [
    {
      icon: BookOpen,
      title: "Education & Vocational Training",
      description:
        "Training centers and education initiatives that enable financial independence.",
      image:
        "https://images.pexels.com/photos/8134848/pexels-photo-8134848.jpeg",
      color: "from-theme-dark-yellow to-theme-orange",
      href: "/education",
    },
    {
      icon: Heart,
      title: "Healthcare & Wellness",
      description:
        "Primary healthcare, maternal care, immunization and health education.",
      image:
        "https://images.pexels.com/photos/6823567/pexels-photo-6823567.jpeg",
      color: "from-blue-500 to-blue-600",
      href: "/healthcare",
    },
    {
      icon: Users,
      title: "Child Welfare",
      description:
        "Non-formal education, shelter, and protection for vulnerable children.",
      image:
        "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg",
      color: "from-theme-dark-yellow to-theme-orange",
      href: "/child-welfare",
    },
    {
      icon: Sparkles,
      title: "Women Empowerment",
      description:
        "Mentorship, scholarships, and entrepreneurship for women leaders.",
      image:
        "https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg",
      color: "from-rose-500 to-pink-600",
      href: "/women-empowerment",
    },
    {
      icon: Scale,
      title: "Legal Awareness",
      description: "Rights literacy, mediation support, and policy advocacy.",
      image:
        "https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg",
      color: "from-theme-dark-yellow to-theme-orange",
      href: "/legal-awareness",
    },
    {
      icon: Wrench,
      title: "Vocational Training",
      description:
        "Market-aligned trades with placement and entrepreneurship pathways.",
      image:
        "https://images.pexels.com/photos/3184312/pexels-photo-3184312.jpeg",
      color: "from-theme-dark-yellow to-theme-orange",
      href: "/vocational-training",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-theme-orange">Programs</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We run comprehensive programs addressing key areas of women
            empowerment, child welfare, and community development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <a
              key={index}
              href={program.href}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-900/60 to-gray-900/50 opacity-80 group-hover:opacity-90 transition-opacity`}
                ></div>
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <program.icon className={`h-6 w-6 text-white fill-${program.color}`} />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {program.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {program.description}
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <span className="text-theme-orange font-semibold group-hover:text-theme-dark-orange transition-colors inline-flex items-center">
                    Know More →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            className="bg-gradient-to-r from-theme-orange to-theme-dark-orange text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            onClick={() => setIsDonationOpen(true)}
          >
            Support Our Programs
          </button>
        </div>
      </div>
      <DonationForm
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        programTitle="Donation"
      />
    </section>
  );
};

export default Programs;
