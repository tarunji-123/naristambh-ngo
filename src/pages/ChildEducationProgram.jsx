import React, { useState } from 'react';
import { BookOpen, School, Users, Star, Heart, ArrowRight, CheckCircle } from 'lucide-react';
import DonationForm from '../components/common/DonationForm';
import VolunteerForm from '../components/common/VolunteerForm';

const ChildEducationProgram = () => {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);

  const modules = [
    { icon: BookOpen, title: 'Bridge Learning', description: 'Age-appropriate literacy & numeracy for out-of-school children.' },
    { icon: Star, title: 'STEM Labs', description: 'Hands-on experiments to spark curiosity and critical thinking.' },
    { icon: School, title: 'School Readiness', description: 'Orientation, school kits, and enrollment support.' },
    { icon: Users, title: 'After-School Support', description: 'Tutoring, mentoring, and holistic development.' }
  ];

  const stats = [
    { number: '9,800+', label: 'Children Re-enrolled' },
    { number: '120', label: 'Learning Centers' },
    { number: '92%', label: 'Retention Rate' },
    { number: '4 States', label: 'Program Reach' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-sky-900 via-blue-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg"
            alt="Child Education"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100/20 backdrop-blur-sm text-blue-200 rounded-full text-sm font-semibold mb-6">
              <School className="w-4 h-4 mr-2" />
              Child Education Program
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Learning Today,
              <span className="text-blue-300 block">Leading Tomorrow</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Foundational learning and academic support to help every child thrive in school.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => setIsDonationOpen(true)} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center">
                <Heart className="w-5 h-5 mr-2" /> Fund a Classroom
              </button>
              <button onClick={() => setIsVolunteerOpen(true)} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all flex items-center justify-center">
                <Users className="w-5 h-5 mr-2" /> Tutor a Child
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
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{i + 1}</span>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{s.number}</div>
                <div className="text-gray-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Children <span className="text-blue-600">Learn</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Engaging curricula designed to bridge learning gaps and spark imagination.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {modules.map((m, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mb-4">
                  <m.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{m.title}</h3>
                <p className="text-gray-600 text-sm">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <blockquote className="text-lg text-gray-700 leading-relaxed mb-6">
                "I missed two years of school. With the bridge classes, I caught up and topped my class this year!"
              </blockquote>
              <div className="flex items-center text-blue-600">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="font-semibold">Back to School Success</span>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/6646924/pexels-photo-6646924.jpeg"
                alt="Child learning"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Help a Child Learn</h2>
          <p className="text-xl text-blue-100 mb-8">Sponsor learning kits, tutors, and center operations.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setIsDonationOpen(true)} className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105">Donate</button>
            <button onClick={() => setIsVolunteerOpen(true)} className="bg-blue-700 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-800 transition-all flex items-center justify-center">
              Become a Tutor <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </section>

      <DonationForm isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} programTitle="Child Education" />
      <VolunteerForm isOpen={isVolunteerOpen} onClose={() => setIsVolunteerOpen(false)} programTitle="Child Education" />
    </div>
  );
};

export default ChildEducationProgram;


