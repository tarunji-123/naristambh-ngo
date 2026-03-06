import React from "react";
import { Mail, Phone, MapPin, Send, Users, Clock } from "lucide-react";

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg"
            alt="Contact us"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/60 to-gray-900/50"></div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-theme-light-yellow/20 backdrop-blur-sm text-theme-yellow rounded-full text-sm font-semibold mb-6">
            Contact Us
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            We'd Love to Hear From You
          </h1>
          <p className="text-theme-light-yellow">
            Whether you want to volunteer, partner, or ask a question—reach out.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg border">
            <div className="w-12 h-12 bg-gradient-to-r from-theme-dark-yellow to-theme-orange rounded-lg flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div className="font-semibold text-gray-900 mb-1">Email</div>
            <a
              href="mailto:hello@naristambh.org"
              className="text-theme-dark-orange"
            >
              hello@naristambh.org
            </a>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border">
            <div className="w-12 h-12 bg-gradient-to-r from-theme-dark-yellow to-theme-orange rounded-lg flex items-center justify-center mb-4">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div className="font-semibold text-gray-900 mb-1">Phone</div>
            <a href="tel:+911234567890" className="text-theme-dark-orange">
              +91 9810776604
            </a>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border">
            <div className="w-12 h-12 bg-gradient-to-r from-theme-dark-yellow to-theme-orange rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="font-semibold text-gray-900 mb-1">Hours</div>
            <div className="text-gray-700">Mon–Fri, 10:00 AM – 6:00 PM</div>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="pb-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-lg border">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Send a Message
            </h2>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-dark-yellow focus:border-theme-dark-yellow"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-dark-yellow focus:border-theme-dark-yellow"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-dark-yellow focus:border-theme-dark-yellow"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-dark-yellow focus:border-theme-dark-yellow"
                />
              </div>
              <textarea
                rows="5"
                placeholder="Your message..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-dark-yellow focus:border-theme-dark-yellow"
              ></textarea>
              <button
                type="button"
                className="px-6 py-3 bg-gradient-to-r from-theme-orange to-theme-dark-orange text-white rounded-lg hover:shadow-lg transition-all inline-flex items-center"
              >
                Send Message <Send className="w-4 h-4 ml-2" />
              </button>
            </form>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg border">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Visit Us</h3>
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-theme-orange mt-1" />
              <div className="text-gray-700">
              I-1791 Basement CR Park New Delhi 110019.
              </div>
            </div>
            <div className="mt-6">
              {/* <iframe
                title="map"
                className="w-full h-56 rounded-lg"
                src="https://maps.google.com/maps?q=New%20Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"
              ></iframe> */}
                <iframe 
                title="map"
                className="w-full h-56 rounded-lg"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4390.555684356798!2d77.25329048785919!3d28.535446213108447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce161fd8b6747%3A0xa77611a8ad82dce6!2s1791%2C%20CR%20Park%20Main%20Rd%2C%20Govindpuri%20Extension%2C%20Kalkaji%2C%20New%20Delhi%2C%20Delhi%20110019!5e1!3m2!1sen!2sin!4v1762397638279!5m2!1sen!2sin" allowfullscreen="" loading="lazy" ></iframe>
              </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
