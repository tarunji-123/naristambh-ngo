import React from 'react';
import { Mail, Phone, MapPin, Send, Users, Clock } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-green-100/20 backdrop-blur-sm text-green-200 rounded-full text-sm font-semibold mb-6">Contact Us</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">We'd Love to Hear From You</h1>
          <p className="text-green-100">Whether you want to volunteer, partner, or ask a question—reach out.</p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg border">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4"><Mail className="w-6 h-6 text-white" /></div>
            <div className="font-semibold text-gray-900 mb-1">Email</div>
            <a href="mailto:hello@naristambh.org" className="text-emerald-700">hello@naristambh.org</a>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4"><Phone className="w-6 h-6 text-white" /></div>
            <div className="font-semibold text-gray-900 mb-1">Phone</div>
            <a href="tel:+911234567890" className="text-emerald-700">+91 12345 67890</a>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4"><Clock className="w-6 h-6 text-white" /></div>
            <div className="font-semibold text-gray-900 mb-1">Hours</div>
            <div className="text-gray-700">Mon–Fri, 10:00 AM – 6:00 PM</div>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="pb-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-lg border">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
                <input type="email" placeholder="Email Address" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <input type="tel" placeholder="Phone" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
                <input type="text" placeholder="Subject" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
              </div>
              <textarea rows="5" placeholder="Your message..." className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"></textarea>
              <button type="button" className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all inline-flex items-center">Send Message <Send className="w-4 h-4 ml-2" /></button>
            </form>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg border">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Visit Us</h3>
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-emerald-600 mt-1" />
              <div className="text-gray-700">Naristambh Foundation, 123 Community Street, New Delhi, India</div>
            </div>
            <div className="mt-6">
              <iframe title="map" className="w-full h-56 rounded-lg" src="https://maps.google.com/maps?q=New%20Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;


