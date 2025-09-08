import React from 'react';
import { Target, Users, Award, Globe } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'Empowering women and children through education, healthcare, and skill development programs.',
    },
    {
      icon: Users,
      title: 'Community Focus',
      description: 'Building stronger communities by focusing on gender equality and child welfare initiatives.',
    },
    {
      icon: Award,
      title: 'Proven Impact',
      description: 'Over a decade of successful programs creating lasting change in thousands of lives.',
    },
    {
      icon: Globe,
      title: 'Widespread Reach',
      description: 'Operating across multiple states with a network of dedicated volunteers and partners.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            About <span className="text-emerald-600">Naristambh Foundation</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Established under the Companies Act 2013, we are committed to creating opportunities 
            and providing support for women and children from underprivileged communities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">Our Story</h3>
            <p className="text-gray-600 leading-relaxed">
              Naristambh Foundation was born from a vision to create a society where every woman 
              has access to education, healthcare, and economic opportunities, and every child 
              can dream of a brighter future regardless of their circumstances.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We work tirelessly to bridge the gap between privilege and need, focusing on 
              sustainable development programs that create lasting impact in communities across India.
            </p>
            <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-500">
              <p className="text-purple-800 font-semibold">
              </p>
            </div>
            <div className="bg-emerald-50 p-6 rounded-lg border-l-4 border-emerald-500">
              <p className="text-emerald-800 font-semibold">
                "Every woman empowered, every child supported, every community strengthened."
              </p>
              <p className="text-emerald-600 text-sm mt-2">- Our Founding Principle</p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/6646919/pexels-photo-6646919.jpeg"
              alt="Community work"
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group bg-gray-50 p-6 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;