import React from 'react';
import { TrendingUp, Users, Heart, BookOpen, Home, Award } from 'lucide-react';

const Impact = () => {
  const impactStats = [
    {
      icon: Users,
      number: '15,247',
      label: 'Women Empowered',
      description: 'Through our education and vocational training programs',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: BookOpen,
      number: '8,500',
      label: 'Children Educated',
      description: 'Street and working children provided with non-formal education',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Heart,
      number: '12,000',
      label: 'Healthcare Services',
      description: 'Medical consultations and health education sessions conducted',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Home,
      number: '150',
      label: 'Communities Reached',
      description: 'Across multiple states in India',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: TrendingUp,
      number: '2,300',
      label: 'Jobs Created',
      description: 'Employment opportunities generated for youth and women',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Award,
      number: '95%',
      label: 'Success Rate',
      description: 'Of our program participants show improved quality of life',
      color: 'from-teal-500 to-teal-600'
    }
  ];

  return (
    <section id="impact" className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-theme-orange">Impact</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Since our inception, we have been creating meaningful change in communities 
            across India. Here's how we're making a difference.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {impactStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mb-6`}>
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-xl font-semibold text-gray-800 mb-3">{stat.label}</div>
              <p className="text-gray-600 leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* Success Story */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Success Story</h3>
              <blockquote className="text-lg text-gray-700 leading-relaxed mb-6">
                "Naristambh Foundation changed my life completely. Through their vocational training program, 
                I learned tailoring skills and now I run my own small business. I can support my family 
                and send my children to school. Today, I'm not just financially independent but also 
                helping other women in my community."
              </blockquote>
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/8134848/pexels-photo-8134848.jpeg"
                  alt="Success story"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <div className="font-semibold text-gray-900">Priya Sharma</div>
                  <div className="text-gray-600">Vocational Training Graduate</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/7551659/pexels-photo-7551659.jpeg"
                alt="Success story"
                className="w-full h-80 object-cover rounded-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;